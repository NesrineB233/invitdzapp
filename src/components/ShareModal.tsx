import React, { useState } from 'react';
import { Copy, Check, MessageCircle, Mail, QrCode, X } from 'lucide-react';
import { InvitationData } from '../types/invitation';

interface ShareModalProps {
  invitation: InvitationData;
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ invitation, isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const shareUrl = `${window.location.origin}/?inv=${invitation.id}`;
  const whatsappMessage = encodeURIComponent(
    `Bonjour ! ✨ Nous avons la grande joie de vous convier à notre événement : ${invitation.title} (${invitation.subtitle}).\n\nDécouvrez votre invitation digitale et confirmez votre présence ici : ${shareUrl}`
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-[#E8E2D9] space-y-4">
        <div className="flex items-center justify-between border-b border-[#E8E2D9] pb-3">
          <div>
            <h4 className="text-lg font-serif-cormorant font-bold text-[#1C1917]">
              Partager l’Invitation
            </h4>
            <p className="text-xs text-[#78716C]">{invitation.title}</p>
          </div>
          <button
            onClick={onClose}
            className="text-xs text-[#78716C] hover:text-[#1C1917] p-1 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Link copy */}
        <div>
          <label className="text-xs font-semibold text-[#44403C] block mb-1">
            Lien d’accès direct pour vos invités
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] text-[#57534E] focus:outline-hidden"
            />
            <button
              onClick={handleCopy}
              className="px-3 py-2 rounded-lg bg-[#1C1917] text-white text-xs font-medium hover:bg-[#2E2A27] transition-colors flex items-center gap-1 cursor-pointer shrink-0"
            >
              {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
              <span>{copied ? 'Copié' : 'Copier'}</span>
            </button>
          </div>
        </div>

        {/* Direct Channels */}
        <div className="space-y-2 pt-2">
          <span className="text-xs font-semibold text-[#44403C] block">
            Diffuser directement
          </span>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={`https://wa.me/?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 p-2.5 rounded-lg border border-[#D5CCC0] hover:bg-[#FAF8F5] text-xs font-medium text-[#1C1917] transition-colors"
            >
              <MessageCircle size={15} className="text-emerald-600" />
              <span>Via WhatsApp</span>
            </a>
            <a
              href={`mailto:?subject=${encodeURIComponent(`Invitation : ${invitation.title}`)}&body=${whatsappMessage}`}
              className="flex items-center justify-center gap-2 p-2.5 rounded-lg border border-[#D5CCC0] hover:bg-[#FAF8F5] text-xs font-medium text-[#1C1917] transition-colors"
            >
              <Mail size={15} className="text-[#B38728]" />
              <span>Par E-mail</span>
            </a>
          </div>
        </div>

        {/* QR Code preview */}
        <div className="pt-3 border-t border-[#E8E2D9] text-center">
          <div className="text-xs text-[#78716C] mb-2">
            Idéal pour insérer sur un carton papier complémentaire ou livret de messe :
          </div>
          <div className="inline-block p-3 bg-[#FAF8F5] rounded-xl border border-[#E8E2D9]">
            <div className="w-24 h-24 bg-[#1C1917] p-1.5 rounded flex flex-col justify-between mx-auto">
              <div className="flex justify-between">
                <div className="w-6 h-6 bg-white border-2 border-[#1C1917] rounded-xs" />
                <div className="w-6 h-6 bg-white border-2 border-[#1C1917] rounded-xs" />
              </div>
              <div className="text-[7px] text-white font-mono">SCAN RSVP</div>
              <div className="flex justify-between">
                <div className="w-6 h-6 bg-white border-2 border-[#1C1917] rounded-xs" />
                <div className="w-6 h-6 bg-white border-2 border-[#1C1917] rounded-xs" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
