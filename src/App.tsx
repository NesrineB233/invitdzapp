import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategorySelector } from './components/CategorySelector';
import { TemplateGallery } from './components/TemplateGallery';
import { HowItWorks } from './components/HowItWorks';
import { InteractiveCard } from './components/InteractiveCard';
import { InvitationStudio } from './components/InvitationStudio';
import { RsvpDashboard } from './components/RsvpDashboard';
import { ShareModal } from './components/ShareModal';
import { SearchModal } from './components/SearchModal';
import { AboutModal } from './components/AboutModal';
import { ContactModal } from './components/ContactModal';
import { PhotoShowcaseModal } from './components/PhotoShowcaseModal';
import { Footer } from './components/Footer';
import { INITIAL_INVITATIONS, INITIAL_GUESTS } from './data/mockData';
import { InvitationData, GuestResponse } from './types/invitation';
import { X, Sparkles, ArrowLeft, ArrowRight, Image as ImageIcon } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'home' | 'models' | 'custom' | 'about' | 'contact' | 'account' | 'demo'
  >('home');
  const [invitations, setInvitations] = useState<InvitationData[]>(INITIAL_INVITATIONS);
  const [activeInvitation, setActiveInvitation] = useState<InvitationData>(INITIAL_INVITATIONS[0]);
  const [guests, setGuests] = useState<GuestResponse[]>(INITIAL_GUESTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Modals
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  // Handle RSVP
  const handleRsvpSubmit = (newResponse: GuestResponse) => {
    setGuests((prev) => [newResponse, ...prev]);
  };

  // Handle saving an edited invitation from the studio
  const handleSaveInvitation = (updated: InvitationData) => {
    setActiveInvitation(updated);
    setInvitations((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  };

  // Add guest manually from dashboard
  const handleAddGuest = (newGuest: GuestResponse) => {
    setGuests((prev) => [newGuest, ...prev]);
  };

  // Update guest status from dashboard
  const handleUpdateGuestStatus = (id: string, status: GuestResponse['status']) => {
    setGuests((prev) =>
      prev.map((g) => (g.id === id ? { ...g, status } : g))
    );
  };

  // Open demo modal for a specific invitation
  const handleOpenDemo = (inv: InvitationData) => {
    setActiveInvitation(inv);
    setIsDemoModalOpen(true);
  };

  // Open studio customizer for a specific invitation
  const handleCustomize = (inv: InvitationData) => {
    setActiveInvitation(inv);
    setActiveTab('custom');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabSelect = (tab: typeof activeTab) => {
    if (tab === 'about') {
      setIsAboutModalOpen(true);
      return;
    }
    if (tab === 'contact') {
      setIsContactModalOpen(true);
      return;
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#2A231C] selection:bg-[#E5D7B7] selection:text-[#1C1917]">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleTabSelect}
        onOpenSearch={() => setIsSearchModalOpen(true)}
        onOpenPhotos={() => setIsPhotoModalOpen(true)}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        {/* VIEW 1: HOME PAGE (Matches the user's design image) */}
        {activeTab === 'home' && (
          <div>
            {/* 1. Hero Section */}
            <Hero
              onExploreModels={() => {
                const el = document.getElementById('catalog-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              onCreateInvitation={() => {
                setActiveTab('custom');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenLiveCard={() => handleOpenDemo(activeInvitation)}
            />

            {/* 2. Categories Section ("Nos catégories") */}
            <CategorySelector
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => setSelectedCategory(cat)}
              onViewAll={() => {
                setSelectedCategory('all');
                const el = document.getElementById('catalog-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* 3. Popular Models Section ("Modèles populaires") */}
            <div id="catalog-section">
              <TemplateGallery
                invitations={invitations}
                selectedCategory={selectedCategory}
                onSelectInvitation={handleOpenDemo}
                onCustomizeInvitation={handleCustomize}
                onViewAll={() => setSelectedCategory('all')}
              />
            </div>

            {/* 4. How It Works Section ("Comment ça marche ? En 4 étapes simples") */}
            <HowItWorks />
          </div>
        )}

        {/* VIEW 2: MODÈLES (Full Catalog View) */}
        {activeTab === 'models' && (
          <div className="py-8">
            <CategorySelector
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => setSelectedCategory(cat)}
              onViewAll={() => setSelectedCategory('all')}
            />
            <TemplateGallery
              invitations={invitations}
              selectedCategory={selectedCategory}
              onSelectInvitation={handleOpenDemo}
              onCustomizeInvitation={handleCustomize}
            />
          </div>
        )}

        {/* VIEW 3: PERSONNALISER (Studio Creator) */}
        {activeTab === 'custom' && (
          <div className="py-4">
            <div className="max-w-7xl mx-auto px-6 pt-4 flex items-center justify-between">
              <button
                onClick={() => setActiveTab('home')}
                className="text-xs font-medium text-[#786D61] hover:text-[#2A231C] transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft size={13} />
                <span>Retour à l’accueil</span>
              </button>
            </div>
            <InvitationStudio
              currentInvitation={activeInvitation}
              onSaveInvitation={handleSaveInvitation}
              onShare={() => setIsShareModalOpen(true)}
            />
          </div>
        )}

        {/* VIEW 4: MON COMPTE & GESTION RSVP */}
        {activeTab === 'account' && (
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-6 pt-2 flex items-center justify-between">
              <button
                onClick={() => setActiveTab('home')}
                className="text-xs font-medium text-[#786D61] hover:text-[#2A231C] transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft size={13} />
                <span>Retour à l’accueil</span>
              </button>
            </div>
            <RsvpDashboard
              guests={guests}
              onAddGuest={handleAddGuest}
              onUpdateStatus={handleUpdateGuestStatus}
            />
          </div>
        )}

        {/* VIEW 5: DÉMO PLEIN ÉCRAN */}
        {activeTab === 'demo' && (
          <div className="py-12 max-w-4xl mx-auto px-6">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setActiveTab('home')}
                className="text-xs font-medium text-[#786D61] hover:text-[#2A231C] transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft size={13} />
                <span>Retour à l’accueil</span>
              </button>
              <button
                onClick={() => handleCustomize(activeInvitation)}
                className="px-4 py-2 rounded-full bg-[#9E6E49] hover:bg-[#8B5E3C] text-white text-xs font-medium transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles size={13} />
                <span>Personnaliser ce modèle</span>
              </button>
            </div>
            <InteractiveCard
              invitation={activeInvitation}
              onRsvpSubmit={handleRsvpSubmit}
              onShareClick={() => setIsShareModalOpen(true)}
            />
          </div>
        )}
      </main>

      {/* INTERACTIVE DEMO POPUP MODAL (When clicking 'Voir la démo' or Hero Phone) */}
      {isDemoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="relative w-full max-w-xl bg-white rounded-3xl p-4 sm:p-6 shadow-2xl border border-[#E8E2D9] my-8">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#EFE8DF]">
              <div className="flex items-baseline gap-2.5">
                <span className="font-serif-cormorant text-xl font-bold text-[#221C17]">
                  {activeInvitation.title}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#9E6E49]">
                  {activeInvitation.categoryTag}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setIsDemoModalOpen(false);
                    handleCustomize(activeInvitation);
                  }}
                  className="px-3 py-1 rounded-full bg-[#9E6E49] text-white text-xs font-medium hover:bg-[#8B5E3C] transition-colors cursor-pointer"
                >
                  Personnaliser
                </button>
                <button
                  onClick={() => setIsDemoModalOpen(false)}
                  className="p-1 text-[#78716C] hover:text-[#1C1917] cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <InteractiveCard
              invitation={activeInvitation}
              onRsvpSubmit={handleRsvpSubmit}
              onShareClick={() => setIsShareModalOpen(true)}
            />
          </div>
        </div>
      )}

      {/* Global Modals */}
      <SearchModal
        isOpen={isSearchModalOpen}
        invitations={invitations}
        onClose={() => setIsSearchModalOpen(false)}
        onSelectInvitation={handleOpenDemo}
      />

      <AboutModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        onOpenCustomizer={() => {
          setActiveTab('custom');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />

      <ShareModal
        invitation={activeInvitation}
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />

      <PhotoShowcaseModal
        isOpen={isPhotoModalOpen}
        onClose={() => setIsPhotoModalOpen(false)}
      />

      {/* Dark Forest Green Footer matching design image */}
      <Footer onSelectTab={handleTabSelect} />
    </div>
  );
}
