import React from 'react';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: 'home' | 'models' | 'custom' | 'about' | 'contact' | 'account' | 'demo') => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  return (
    <footer className="bg-[#222D23] text-white py-12 border-t border-[#182019]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          {/* Left Brand Lockup */}
          <button
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-3 text-left cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-[#E5D7B7]">
              <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8 stroke-[#E5D7B7]">
                <path
                  d="M24 6 C24 16 16 26 12 36 C18 36 22 34 24 38 C26 34 30 36 36 36 C32 26 24 16 24 6 Z"
                  fill="#C5A059"
                  fillOpacity="0.25"
                  strokeWidth="1.5"
                />
                <path
                  d="M24 12 C24 22 19 28 16 34 C21 34 23 32 24 36 C25 32 27 34 32 34 C29 28 24 22 24 12 Z"
                  fill="#E5D7B7"
                  fillOpacity="0.4"
                  strokeWidth="1.5"
                />
                <circle cx="24" cy="38" r="1.5" fill="#E5D7B7" />
              </svg>
            </div>
            <div>
              <span className="font-serif-cormorant text-2xl font-bold tracking-tight text-white leading-none block">
                InvitaDZ
              </span>
              <span className="text-[10px] tracking-widest uppercase font-mono text-white/60 block mt-0.5">
                Haute Papeterie Digitale
              </span>
            </div>
          </button>

          {/* Center Navigation Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs text-white/80">
            <button onClick={() => onSelectTab('home')} className="hover:text-white transition-colors cursor-pointer">
              Accueil
            </button>
            <button onClick={() => onSelectTab('models')} className="hover:text-white transition-colors cursor-pointer">
              Modèles
            </button>
            <button onClick={() => onSelectTab('custom')} className="hover:text-white transition-colors cursor-pointer">
              Studio
            </button>
            <button onClick={() => onSelectTab('about')} className="hover:text-white transition-colors cursor-pointer">
              À propos
            </button>
            <button onClick={() => onSelectTab('contact')} className="hover:text-white transition-colors cursor-pointer">
              Contact
            </button>
          </nav>

          {/* Right Social Icons */}
          <div className="flex items-center gap-3 text-white/80">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#E5D7B7] transition-colors p-2"
              title="Instagram"
              aria-label="Instagram"
            >
              <Instagram size={17} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#E5D7B7] transition-colors p-2"
              title="Facebook"
              aria-label="Facebook"
            >
              <Facebook size={17} />
            </a>
            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#E5D7B7] transition-colors p-2"
              title="WhatsApp"
              aria-label="WhatsApp"
            >
              <MessageCircle size={17} />
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 text-center text-[11px] text-white/60">
          © 2026 InvitaDZ. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};
