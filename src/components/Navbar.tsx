import React from 'react';
import { Search, User } from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'models' | 'custom' | 'about' | 'contact' | 'account' | 'demo';
  onSelectTab: (tab: 'home' | 'models' | 'custom' | 'about' | 'contact' | 'account' | 'demo') => void;
  onOpenSearch: () => void;
  onOpenPhotos?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onSelectTab, onOpenSearch, onOpenPhotos }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#EAE2D7]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Single-line Brand Lockup */}
        <button
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2.5 text-left cursor-pointer group shrink-0"
        >
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-[#B38728] transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 48 48" fill="none" className="w-7 h-7 stroke-[#B38728]">
              <path
                d="M24 6 C24 16 16 26 12 36 C18 36 22 34 24 38 C26 34 30 36 36 36 C32 26 24 16 24 6 Z"
                fill="#C5A059"
                fillOpacity="0.18"
                strokeWidth="1.5"
              />
              <path
                d="M24 12 C24 22 19 28 16 34 C21 34 23 32 24 36 C25 32 27 34 32 34 C29 28 24 22 24 12 Z"
                fill="#B38728"
                fillOpacity="0.3"
                strokeWidth="1.5"
              />
              <circle cx="24" cy="38" r="1.5" fill="#B38728" />
            </svg>
          </div>
          <span className="font-serif-cormorant text-2xl font-bold tracking-tight text-[#221C17] leading-none whitespace-nowrap">
            InvitaDZ
          </span>
        </button>

        {/* Zone 2: Center Navigation Links (5 clean links) */}
        <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#5E5349]">
          <button
            onClick={() => onSelectTab('home')}
            className={`transition-colors hover:text-[#9E6E49] cursor-pointer py-1 whitespace-nowrap relative ${
              activeTab === 'home' ? 'text-[#221C17] font-semibold' : ''
            }`}
          >
            Accueil
            {activeTab === 'home' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#9E6E49] rounded-full" />
            )}
          </button>
          <button
            onClick={() => onSelectTab('models')}
            className={`transition-colors hover:text-[#9E6E49] cursor-pointer py-1 whitespace-nowrap relative ${
              activeTab === 'models' ? 'text-[#221C17] font-semibold' : ''
            }`}
          >
            Modèles
            {activeTab === 'models' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#9E6E49] rounded-full" />
            )}
          </button>
          <button
            onClick={() => onSelectTab('custom')}
            className={`transition-colors hover:text-[#9E6E49] cursor-pointer py-1 whitespace-nowrap relative ${
              activeTab === 'custom' ? 'text-[#221C17] font-semibold' : ''
            }`}
          >
            Personnaliser
            {activeTab === 'custom' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#9E6E49] rounded-full" />
            )}
          </button>
          {onOpenPhotos && (
            <button
              onClick={onOpenPhotos}
              className="transition-colors hover:text-[#9E6E49] cursor-pointer py-1 whitespace-nowrap"
            >
              Galerie
            </button>
          )}
          <button
            onClick={() => onSelectTab('contact')}
            className={`transition-colors hover:text-[#9E6E49] cursor-pointer py-1 whitespace-nowrap ${
              activeTab === 'contact' ? 'text-[#221C17] font-semibold' : ''
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Right Utility Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenSearch}
            className="w-10 h-10 flex items-center justify-center text-[#5E5349] hover:text-[#221C17] transition-colors rounded-full hover:bg-[#F1EAE0] cursor-pointer"
            title="Rechercher un modèle"
            aria-label="Rechercher un modèle"
          >
            <Search size={18} />
          </button>

          <button
            onClick={() => onSelectTab('account')}
            className="px-4 py-2 rounded-full bg-[#221C17] hover:bg-[#3A3028] text-white text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <User size={14} />
            <span>Espace RSVP</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sub-bar */}
      <div className="md:hidden flex items-center justify-around px-3 py-2 border-t border-[#EAE2D7] text-xs font-medium text-[#5E5349] overflow-x-auto gap-2">
        <button
          onClick={() => onSelectTab('home')}
          className={`px-2.5 py-1.5 whitespace-nowrap ${activeTab === 'home' ? 'text-[#9E6E49] font-semibold' : ''}`}
        >
          Accueil
        </button>
        <button
          onClick={() => onSelectTab('models')}
          className={`px-2.5 py-1.5 whitespace-nowrap ${activeTab === 'models' ? 'text-[#9E6E49] font-semibold' : ''}`}
        >
          Modèles
        </button>
        <button
          onClick={() => onSelectTab('custom')}
          className={`px-2.5 py-1.5 whitespace-nowrap ${activeTab === 'custom' ? 'text-[#9E6E49] font-semibold' : ''}`}
        >
          Studio
        </button>
        <button
          onClick={() => onSelectTab('account')}
          className={`px-2.5 py-1.5 whitespace-nowrap ${activeTab === 'account' ? 'text-[#9E6E49] font-semibold' : ''}`}
        >
          RSVP
        </button>
      </div>
    </header>
  );
};
