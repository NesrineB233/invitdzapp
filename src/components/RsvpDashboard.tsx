import React, { useState } from 'react';
import {
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  Download,
  Plus,
  Search,
  Filter,
  Utensils,
  MessageSquare
} from 'lucide-react';
import { GuestResponse } from '../types/invitation';

interface RsvpDashboardProps {
  guests: GuestResponse[];
  onAddGuest: (guest: GuestResponse) => void;
  onUpdateStatus: (id: string, status: GuestResponse['status']) => void;
}

export const RsvpDashboard: React.FC<RsvpDashboardProps> = ({
  guests,
  onAddGuest,
  onUpdateStatus
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  
  // New guest state
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newCount, setNewCount] = useState(1);
  const [newDietary, setNewDietary] = useState<GuestResponse['dietaryPreference']>('standard');

  const totalGuests = guests.reduce((acc, g) => acc + g.guestsCount, 0);
  const confirmedGuests = guests
    .filter((g) => g.status === 'confirmed')
    .reduce((acc, g) => acc + g.guestsCount, 0);
  const declinedGuests = guests
    .filter((g) => g.status === 'declined')
    .reduce((acc, g) => acc + g.guestsCount, 0);
  const pendingGuests = guests
    .filter((g) => g.status === 'pending')
    .reduce((acc, g) => acc + g.guestsCount, 0);

  const confirmationRate = totalGuests > 0 ? Math.round((confirmedGuests / totalGuests) * 100) : 0;

  // Dietary counts
  const dietaryCounts = guests
    .filter((g) => g.status === 'confirmed')
    .reduce((acc, g) => {
      acc[g.dietaryPreference] = (acc[g.dietaryPreference] || 0) + g.guestsCount;
      return acc;
    }, {} as Record<string, number>);

  const filteredGuests = guests.filter((g) => {
    const matchSearch =
      g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (g.note && g.note.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchStatus = statusFilter === 'all' || g.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleCreateGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    onAddGuest({
      id: `guest-${Date.now()}`,
      name: newName,
      email: newEmail.trim() || 'invite@aura-invitations.com',
      status: 'pending',
      guestsCount: newCount,
      dietaryPreference: newDietary,
      respondedAt: 'Ajouté par l’hôte'
    });

    setNewName('');
    setNewEmail('');
    setNewCount(1);
    setShowAddModal(false);
  };

  const handleExportCsv = () => {
    const headers = ['Nom', 'Email', 'Statut', 'Convives', 'Régime', 'Pass Ticket', 'Table', 'Détails Régime', 'Message'];
    const rows = guests.map((g) => [
      `"${g.name.replace(/"/g, '""')}"`,
      `"${g.email.replace(/"/g, '""')}"`,
      g.status,
      g.guestsCount,
      g.dietaryPreference,
      `"${g.ticketCode || ''}"`,
      `"${g.tableNumber || ''}"`,
      `"${(g.dietaryDetails || '').replace(/"/g, '""')}"`,
      `"${(g.note || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `liste-invites-aura-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 mb-8 border-b border-[#E8E2D9] gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#78716C] mb-1 font-mono">
            <span>TABLEAU DE BORD ORGANISATEUR</span>
            <span>·</span>
            <span>SUIVI EN TEMPS RÉEL</span>
          </div>
          <h2 className="text-3xl font-serif-cormorant font-normal text-[#1C1917]">
            Gestion des Réponses & Convives
          </h2>
          <p className="text-xs text-[#57534E] mt-1">
            Suivi centralisé des confirmations, décomptes des menus et messages reçus.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCsv}
            className="px-3.5 py-2 rounded-lg border border-[#D5CCC0] text-xs font-medium text-[#44403C] hover:bg-neutral-100 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Download size={13} />
            <span>Exporter en CSV</span>
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 rounded-lg bg-[#1C1917] text-white text-xs font-medium hover:bg-[#2E2A27] transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Plus size={13} />
            <span>Ajouter un invité</span>
          </button>
        </div>
      </div>

      {/* Metrics Row (Strict tabular numerals, no floating badge clutter) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl border border-[#E8E2D9]">
          <span className="text-xs text-[#78716C] block mb-1">Total Convives Invités</span>
          <div className="text-3xl font-serif-cormorant font-semibold text-[#1C1917] tabular-nums">
            {totalGuests}
          </div>
          <span className="text-[11px] text-[#A8A29E] mt-1 block">
            sur {guests.length} foyers / invitations
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E8E2D9]">
          <span className="text-xs text-[#78716C] block mb-1">Présences Confirmées</span>
          <div className="text-3xl font-serif-cormorant font-semibold text-[#8C9E89] tabular-nums">
            {confirmedGuests}
          </div>
          <span className="text-[11px] text-[#78716C] mt-1 block">
            Taux d’acceptation : {confirmationRate}%
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E8E2D9]">
          <span className="text-xs text-[#78716C] block mb-1">En Attente de Réponse</span>
          <div className="text-3xl font-serif-cormorant font-semibold text-[#B38728] tabular-nums">
            {pendingGuests}
          </div>
          <span className="text-[11px] text-[#A8A29E] mt-1 block">
            Relance automatique disponible
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E8E2D9]">
          <span className="text-xs text-[#78716C] block mb-1">Déclinations (Absents)</span>
          <div className="text-3xl font-serif-cormorant font-semibold text-[#78716C] tabular-nums">
            {declinedGuests}
          </div>
          <span className="text-[11px] text-[#A8A29E] mt-1 block">
            Avec mot d’affection
          </span>
        </div>
      </div>

      {/* Dietary Requirements Summary */}
      <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#E8E2D9] mb-8">
        <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-[#1C1917]">
          <Utensils size={14} className="text-[#B38728]" />
          <span>Répartition pour le Traiteur (Personnes Confirmées)</span>
        </div>
        <div className="flex flex-wrap gap-4 text-xs text-[#57534E]">
          <div>Standard : <strong className="text-[#1C1917] tabular-nums">{dietaryCounts.standard || 0}</strong></div>
          <span>·</span>
          <div>Végétarien : <strong className="text-[#1C1917] tabular-nums">{dietaryCounts.vegetarian || 0}</strong></div>
          <span>·</span>
          <div>Végan : <strong className="text-[#1C1917] tabular-nums">{dietaryCounts.vegan || 0}</strong></div>
          <span>·</span>
          <div>Sans gluten : <strong className="text-[#1C1917] tabular-nums">{dietaryCounts.gluten_free || 0}</strong></div>
          <span>·</span>
          <div>Halal : <strong className="text-[#1C1917] tabular-nums">{dietaryCounts.halal || 0}</strong></div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
        <div className="relative w-full sm:w-72">
          <Search size={14} className="absolute left-3 top-2.5 text-[#A8A29E]" />
          <input
            type="text"
            placeholder="Rechercher par nom, email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-[#D5CCC0] bg-white focus:outline-hidden focus:border-[#B38728]"
          />
        </div>

        {/* Filter controls */}
        <div className="flex items-center gap-1 p-1 bg-[#F5EFE6] rounded-lg self-stretch sm:self-auto">
          {[
            { id: 'all', label: 'Tous' },
            { id: 'confirmed', label: 'Confirmés' },
            { id: 'pending', label: 'En attente' },
            { id: 'declined', label: 'Déclinés' }
          ].map((status) => (
            <button
              key={status.id}
              onClick={() => setStatusFilter(status.id)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                statusFilter === status.id
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              {status.label}
            </button>
          ))}
        </div>
      </div>

      {/* Guests Table */}
      <div className="bg-white rounded-xl border border-[#E8E2D9] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] border-b border-[#E8E2D9] text-[#78716C] font-mono uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Invité / Foyer</th>
                <th className="py-3 px-4">Couvert(s)</th>
                <th className="py-3 px-4">Statut</th>
                <th className="py-3 px-4">Régime / Notes</th>
                <th className="py-3 px-4">Horodatage</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2ECE4]">
              {filteredGuests.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#78716C]">
                    Aucun invité ne correspond à ces critères.
                  </td>
                </tr>
              ) : (
                filteredGuests.map((guest) => (
                  <tr key={guest.id} className="hover:bg-[#FAF8F5]/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-[#1C1917]">{guest.name}</div>
                      <div className="text-[11px] text-[#78716C]">{guest.email}</div>
                      {guest.ticketCode && (
                        <div className="text-[10px] font-mono text-[#9E6E49] mt-0.5">
                          Pass: <strong>{guest.ticketCode}</strong> · {guest.tableNumber || 'Placement libre'}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums font-medium text-[#1C1917]">
                      {guest.guestsCount} pers.
                    </td>
                    <td className="py-3 px-4">
                      {guest.status === 'confirmed' && (
                        <span className="inline-flex items-center gap-1 text-[#465F42] font-medium">
                          <CheckCircle2 size={13} />
                          <span>Confirmé</span>
                        </span>
                      )}
                      {guest.status === 'declined' && (
                        <span className="inline-flex items-center gap-1 text-[#78716C] font-medium">
                          <XCircle size={13} />
                          <span>Décliné</span>
                        </span>
                      )}
                      {guest.status === 'pending' && (
                        <span className="inline-flex items-center gap-1 text-[#B38728] font-medium">
                          <Clock size={13} />
                          <span>En attente</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="capitalize font-medium text-[#44403C]">
                        {guest.dietaryPreference.replace('_', ' ')}
                      </div>
                      {guest.dietaryDetails && (
                        <div className="text-[11px] text-[#78716C] italic">{guest.dietaryDetails}</div>
                      )}
                      {guest.note && (
                        <div className="text-[11px] text-[#57534E] flex items-center gap-1 mt-0.5">
                          <MessageSquare size={10} className="text-[#B38728] shrink-0" />
                          <span className="truncate max-w-xs">« {guest.note} »</span>
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4 text-[#78716C] text-[11px]">
                      {guest.respondedAt || 'Non renseigné'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {guest.status !== 'confirmed' && (
                          <button
                            onClick={() => onUpdateStatus(guest.id, 'confirmed')}
                            className="px-2 py-1 rounded bg-[#EFECE6] hover:bg-[#E5E0D8] text-[11px] text-[#1C1917] cursor-pointer"
                          >
                            Confirmer
                          </button>
                        )}
                        {guest.status !== 'declined' && (
                          <button
                            onClick={() => onUpdateStatus(guest.id, 'declined')}
                            className="px-2 py-1 rounded bg-[#EFECE6] hover:bg-[#E5E0D8] text-[11px] text-[#1C1917] cursor-pointer"
                          >
                            Décliner
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Guest Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-[#E8E2D9]">
            <div className="flex items-center justify-between border-b border-[#E8E2D9] pb-3 mb-4">
              <h4 className="text-lg font-serif-cormorant font-bold text-[#1C1917]">
                Ajouter un Invité manuellement
              </h4>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-xs text-[#78716C] hover:text-[#1C1917] p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateGuest} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#44403C] block mb-1">
                  Nom & Prénom de l’invité *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Victoire & Arthur Morand"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B38728]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#44403C] block mb-1">
                  Adresse e-mail (optionnel)
                </label>
                <input
                  type="email"
                  placeholder="arthur.morand@exemple.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B38728]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#44403C] block mb-1">
                    Nombre de places
                  </label>
                  <select
                    value={newCount}
                    onChange={(e) => setNewCount(Number(e.target.value))}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B38728]"
                  >
                    <option value={1}>1 personne</option>
                    <option value={2}>2 personnes</option>
                    <option value={3}>3 personnes</option>
                    <option value={4}>4 personnes</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#44403C] block mb-1">
                    Régime alimentaire
                  </label>
                  <select
                    value={newDietary}
                    onChange={(e) => setNewDietary(e.target.value as GuestResponse['dietaryPreference'])}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#B38728]"
                  >
                    <option value="standard">Standard</option>
                    <option value="vegetarian">Végétarien</option>
                    <option value="gluten_free">Sans gluten</option>
                    <option value="halal">Halal</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E8E2D9]">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 text-xs text-[#78716C] hover:text-[#1C1917] cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-medium text-white bg-[#1C1917] rounded-lg hover:bg-[#2E2A27] transition-colors cursor-pointer"
                >
                  Ajouter l’invité
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
