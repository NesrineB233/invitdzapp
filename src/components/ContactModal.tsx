import React, { useState } from 'react';
import { X, Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#E8E2D9] space-y-6">
        <div className="flex items-center justify-between border-b border-[#E8E2D9] pb-4">
          <div>
            <span className="font-serif-cormorant text-2xl font-bold text-[#2A231C] block">
              Contact & Conciergerie
            </span>
            <span className="text-xs text-[#786D61]">
              Notre équipe d’artisans vous accompagne pour votre événement
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-xs text-[#78716C] hover:text-[#1C1917] p-1 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-2">
            <CheckCircle2 size={42} className="text-[#8C9E89] mx-auto" />
            <h4 className="text-xl font-serif-cormorant font-bold text-[#2A231C]">
              Message envoyé avec succès !
            </h4>
            <p className="text-xs text-[#786D61]">
              Notre conciergerie vous répondra sous 24h ouvrées.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#4A4036] block mb-1">
                  Nom & Prénom *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Yasmine B."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#4A4036] block mb-1">
                  Adresse e-mail *
                </label>
                <input
                  type="email"
                  required
                  placeholder="contact@exemple.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#4A4036] block mb-1">
                Votre projet / Message *
              </label>
              <textarea
                required
                rows={3}
                placeholder="Parlez-nous de la date, du lieu et de vos souhaits de personnalisation..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49] resize-none"
              />
            </div>

            {/* Direct contact info */}
            <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#EFE8DF] space-y-1.5 text-xs text-[#574E45]">
              <div className="flex items-center gap-2">
                <Mail size={13} className="text-[#9E6E49]" />
                <span>contact@invitadz.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-[#9E6E49]" />
                <span>WhatsApp Conciergerie : +213 (0) 550 12 34 56</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-[#78716C] hover:text-[#2A231C] cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#9E6E49] hover:bg-[#8B5E3C] text-white text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <Send size={13} />
                <span>Envoyer le message</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
