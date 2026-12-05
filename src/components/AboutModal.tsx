import React from 'react';
import { X, Sparkles, Heart, ShieldCheck, Leaf } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCustomizer: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({
  isOpen,
  onClose,
  onOpenCustomizer
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#E8E2D9] max-h-[90vh] overflow-y-auto space-y-6">
        <div className="flex items-center justify-between border-b border-[#E8E2D9] pb-4">
          <div className="flex items-center gap-2">
            <span className="font-serif-cormorant text-2xl font-bold text-[#2A231C]">
              À propos d’InvitaDZ
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-xs text-[#78716C] hover:text-[#1C1917] p-1 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-[#574E45] leading-relaxed">
          <p>
            <strong className="text-[#2A231C]">InvitaDZ</strong> est le premier studio de conception d’invitations numériques de prestige dédié aux mariages, fiançailles et célébrations en Algérie et dans le monde entier.
          </p>
          <p>
            Nous marions la noblesse de la papeterie traditionnelle d’artisan (dorures à chaud, sceaux de cire millénaires, motifs andalous et orientaux) à l’innovation technologique (gestion des RSVP en temps réel, itinéraire GPS guidé, musique d’ambiance et partage instantané sur WhatsApp).
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#EFE8DF]">
              <Leaf size={16} className="text-emerald-600 mb-1" />
              <div className="font-semibold text-xs text-[#2A231C]">Écologique & Zéro Déchet</div>
              <p className="text-[11px] text-[#786D61] mt-0.5">Aucun papier gaspillé, aucune empreinte postale.</p>
            </div>
            <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#EFE8DF]">
              <Sparkles size={16} className="text-[#C5A059] mb-1" />
              <div className="font-semibold text-xs text-[#2A231C]">Dorures & Sceau 3D</div>
              <p className="text-[11px] text-[#786D61] mt-0.5">Une ouverture d’enveloppe tactile et magique.</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#E8E2D9] flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-[#78716C] hover:text-[#2A231C] cursor-pointer"
          >
            Fermer
          </button>
          <button
            onClick={() => {
              onClose();
              onOpenCustomizer();
            }}
            className="px-5 py-2.5 rounded-full bg-[#9E6E49] hover:bg-[#8B5E3C] text-white text-xs font-semibold transition-colors cursor-pointer shadow-sm"
          >
            Créer mon invitation
          </button>
        </div>
      </div>
    </div>
  );
};
