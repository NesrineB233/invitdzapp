import React, { useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { InvitationData } from '../types/invitation';
import { ResilientImage } from './ResilientImage';

interface SearchModalProps {
  isOpen: boolean;
  invitations: InvitationData[];
  onClose: () => void;
  onSelectInvitation: (inv: InvitationData) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  invitations,
  onClose,
  onSelectInvitation
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const results = invitations.filter(
    (inv) =>
      inv.title.toLowerCase().includes(query.toLowerCase()) ||
      inv.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      inv.hosts.toLowerCase().includes(query.toLowerCase()) ||
      inv.categoryTag.toLowerCase().includes(query.toLowerCase()) ||
      inv.venueCity.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-xs pt-20 px-4">
      <div className="w-full max-w-xl bg-white rounded-2xl p-6 shadow-2xl border border-[#EAE2D7] space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EAE2D7] pb-3">
          <div className="flex items-center gap-2 flex-1">
            <Search size={18} className="text-[#9E6E49]" />
            <input
              type="text"
              autoFocus
              placeholder="Rechercher par modèle, crémaillère, shower, mariage, ville..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full text-xs sm:text-sm focus:outline-hidden bg-transparent"
            />
          </div>
          <button
            onClick={onClose}
            className="text-xs text-[#78716C] hover:text-[#1C1917] p-2 cursor-pointer"
            aria-label="Fermer la recherche"
          >
            <X size={18} />
          </button>
        </div>

        {/* Results list */}
        <div className="max-h-72 overflow-y-auto divide-y divide-[#F5EFE6]">
          {results.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#78716C]">
              Aucun modèle trouvé pour « {query} ».
            </div>
          ) : (
            results.map((inv) => (
              <div
                key={inv.id}
                onClick={() => {
                  onSelectInvitation(inv);
                  onClose();
                }}
                className="py-3 px-2 flex items-center justify-between hover:bg-[#FAF8F5] rounded-lg cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-10 rounded-md overflow-hidden bg-[#FAF8F5] border border-[#EAE2D7] shrink-0">
                    <ResilientImage
                      src={inv.imageUrl}
                      alt={inv.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-serif-cormorant font-semibold text-sm text-[#2A231C]">
                      {inv.title}
                    </div>
                    <div className="text-[11px] text-[#78716C]">
                      {inv.categoryTag} · {inv.venueCity}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs text-[#9E6E49] font-medium">
                  <span>Voir la démo</span>
                  <ArrowRight size={13} />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
