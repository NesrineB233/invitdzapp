import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Save,
  RotateCcw,
  Smartphone,
  Monitor,
  Check,
  Palette,
  Type,
  Calendar,
  MapPin,
  Clock,
  Layers,
  Music,
  Gift,
  Upload,
  Play,
  Pause,
  Trash2,
  FileAudio,
  Disc,
  Volume2,
  Link as LinkIcon
} from 'lucide-react';
import { InvitationData, EventCategory, FoilFinish, FontPairing } from '../types/invitation';
import { InteractiveCard } from './InteractiveCard';

interface InvitationStudioProps {
  currentInvitation: InvitationData;
  onSaveInvitation: (invitation: InvitationData) => void;
  onShare: () => void;
}

const PRESET_TRACKS = [
  {
    id: 'canon-pachelbel',
    title: 'Canon de Pachelbel (Piano & Violon)',
    category: 'Classique & Romantique',
    url: 'https://actions.google.com/sounds/v1/ambiences/gentle_acoustic_guitar.ogg'
  },
  {
    id: 'clair-de-lune',
    title: 'Clair de Lune — Debussy (Harmonie Poétique)',
    category: 'Prestige & Douceur',
    url: 'https://actions.google.com/sounds/v1/ambiences/warm_ambience.ogg'
  },
  {
    id: 'valse-como',
    title: 'Valse des Roses (Cordes du Lac de Côme)',
    category: 'Riviera & Élégance',
    url: 'https://actions.google.com/sounds/v1/water/gentle_stream_with_distant_birds.ogg'
  },
  {
    id: 'oud-andalous',
    title: 'Oud Royal & Chaâbi Andalou',
    category: 'Traditionnel & Fête',
    url: 'https://actions.google.com/sounds/v1/ambiences/outdoor_evening_crickets.ogg'
  },
  {
    id: 'boite-musique',
    title: 'Carillon & Boîte à Musique Féerique',
    category: 'Sons Cristallins',
    url: ''
  }
];

export const InvitationStudio: React.FC<InvitationStudioProps> = ({
  currentInvitation,
  onSaveInvitation,
  onShare
}) => {
  const [formData, setFormData] = useState<InvitationData>(currentInvitation);
  const [previewDevice, setPreviewDevice] = useState<'mobile' | 'desktop'>('mobile');
  const [activeStep, setActiveStep] = useState<'basics' | 'styling' | 'features'>('basics');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Music mode state
  const [musicTab, setMusicTab] = useState<'preset' | 'upload' | 'url'>(
    formData.musicSource || 'preset'
  );
  const [isStudioAudioPlaying, setIsStudioAudioPlaying] = useState(false);
  const [currentPlayingUrl, setCurrentPlayingUrl] = useState<string | null>(null);
  const studioAudioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync when user chooses another template
  useEffect(() => {
    setFormData(currentInvitation);
  }, [currentInvitation]);

  // Stop studio audio preview on unmount
  useEffect(() => {
    return () => {
      if (studioAudioRef.current) {
        studioAudioRef.current.pause();
        studioAudioRef.current = null;
      }
    };
  }, []);

  const handleTextChange = (field: keyof InvitationData, value: unknown) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    onSaveInvitation(formData);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleReset = () => {
    setFormData(currentInvitation);
    if (studioAudioRef.current) {
      studioAudioRef.current.pause();
    }
    setIsStudioAudioPlaying(false);
  };

  // Toggle audio preview in studio
  const handleTogglePreviewAudio = (url: string, title?: string) => {
    if (isStudioAudioPlaying && currentPlayingUrl === url) {
      if (studioAudioRef.current) {
        studioAudioRef.current.pause();
      }
      setIsStudioAudioPlaying(false);
      setCurrentPlayingUrl(null);
    } else {
      if (studioAudioRef.current) {
        studioAudioRef.current.pause();
      }
      if (!url) {
        // Synthesizer chime test
        setIsStudioAudioPlaying(true);
        setCurrentPlayingUrl('synth');
        setTimeout(() => setIsStudioAudioPlaying(false), 2500);
        return;
      }

      const audio = new Audio(url);
      audio.play().then(() => {
        studioAudioRef.current = audio;
        setIsStudioAudioPlaying(true);
        setCurrentPlayingUrl(url);
      }).catch((e) => {
        console.warn('Playback error', e);
      });

      audio.onended = () => {
        setIsStudioAudioPlaying(false);
        setCurrentPlayingUrl(null);
      };
    }
  };

  // Select Preset track
  const handleSelectPreset = (preset: typeof PRESET_TRACKS[0]) => {
    handleTextChange('musicUrl', preset.url);
    handleTextChange('musicTitle', preset.title);
    handleTextChange('musicSource', 'preset');
    handleTextChange('enableMusic', true);
  };

  // Upload MP3 handler
  const handleMusicFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const cleanTitle = file.name.replace(/\.[^/.]+$/, '');
      handleTextChange('musicUrl', dataUrl);
      handleTextChange('musicTitle', cleanTitle);
      handleTextChange('musicSource', 'upload');
      handleTextChange('enableMusic', true);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveMusic = () => {
    handleTextChange('musicUrl', '');
    handleTextChange('musicTitle', '');
    handleTextChange('musicSource', 'preset');
    if (studioAudioRef.current) {
      studioAudioRef.current.pause();
    }
    setIsStudioAudioPlaying(false);
    setCurrentPlayingUrl(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Studio Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-8 border-b border-[#E8E2D9] gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#78716C] mb-1">
            <span>Atelier de Conception</span>
            <span>·</span>
            <span>Éditeur Visuel en Temps Réel</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif-cormorant font-normal text-[#1C1917]">
            Personnaliser Votre Invitation Numérique
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="px-3.5 py-2 rounded-lg border border-[#D5CCC0] text-xs font-medium text-[#57534E] hover:bg-neutral-100 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Réinitialiser</span>
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-[#1C1917] text-white text-xs font-medium hover:bg-[#292524] transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
          >
            {saveSuccess ? <Check size={14} className="text-emerald-400" /> : <Save size={14} />}
            <span>{saveSuccess ? 'Enregistré !' : 'Enregistrer les modifications'}</span>
          </button>
          <button
            onClick={onShare}
            className="px-4 py-2 rounded-lg bg-[#9E6E49] text-white text-xs font-medium hover:bg-[#8B5E3C] transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Sparkles size={14} />
            <span>Partager le lien</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT PANE: Form Customizer */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-[#E8E2D9] shadow-xs space-y-6">
          {/* Step Selector Tabs */}
          <div className="flex items-center gap-1 p-1 bg-[#F5EFE6] rounded-lg">
            <button
              onClick={() => setActiveStep('basics')}
              className={`flex-1 py-1.5 px-3 text-xs font-medium rounded-md transition-colors cursor-pointer text-center ${
                activeStep === 'basics' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              1. Informations
            </button>
            <button
              onClick={() => setActiveStep('styling')}
              className={`flex-1 py-1.5 px-3 text-xs font-medium rounded-md transition-colors cursor-pointer text-center ${
                activeStep === 'styling' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              2. Dorure & Finitions
            </button>
            <button
              onClick={() => setActiveStep('features')}
              className={`flex-1 py-1.5 px-3 text-xs font-medium rounded-md transition-colors cursor-pointer text-center ${
                activeStep === 'features' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              3. Musique & Modules
            </button>
          </div>

          {/* TAB 1: Basics */}
          {activeStep === 'basics' && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <label className="text-xs font-semibold text-[#44403C] block mb-1">
                  Catégorie d’événement
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleTextChange('category', e.target.value as EventCategory)}
                  className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                >
                  <option value="wedding">Mariage d’Exception</option>
                  <option value="housewarming">Crémaillère & Nouvelle Maison</option>
                  <option value="shower">Baby Shower & Bridal Shower</option>
                  <option value="engagement">Fiançailles & Dîner Privé</option>
                  <option value="traditional">Célébration Traditionnelle (Henné / Royal)</option>
                  <option value="birthday">Anniversaire & Célébration</option>
                  <option value="birth">Naissance & Baptême</option>
                  <option value="graduation">Graduation & Succès</option>
                  <option value="ramadan">Ramadan & Soirées Festives</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#44403C] block mb-1">
                    Titre Principal (Noms ou Titre)
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleTextChange('title', e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#44403C] block mb-1">
                    Sous-titre de la célébration
                  </label>
                  <input
                    type="text"
                    value={formData.subtitle}
                    onChange={(e) => handleTextChange('subtitle', e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#44403C] block mb-1">
                  Noms des Hôtes
                </label>
                <input
                  type="text"
                  value={formData.hosts}
                  onChange={(e) => handleTextChange('hosts', e.target.value)}
                  className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#44403C] block mb-1">
                    Date de l’événement
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleTextChange('date', e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#44403C] block mb-1">
                    Heure de début
                  </label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => handleTextChange('time', e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#44403C] block mb-1">
                  Nom du Lieu / Domaine
                </label>
                <input
                  type="text"
                  value={formData.venueName}
                  onChange={(e) => handleTextChange('venueName', e.target.value)}
                  className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#44403C] block mb-1">
                    Adresse
                  </label>
                  <input
                    type="text"
                    value={formData.venueAddress}
                    onChange={(e) => handleTextChange('venueAddress', e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#44403C] block mb-1">
                    Ville & Pays
                  </label>
                  <input
                    type="text"
                    value={formData.venueCity}
                    onChange={(e) => handleTextChange('venueCity', e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#44403C] block mb-1">
                  Message d’accueil & invitation
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => handleTextChange('message', e.target.value)}
                  className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49] resize-none"
                />
              </div>
            </div>
          )}

          {/* TAB 2: Styling & Finishes */}
          {activeStep === 'styling' && (
            <div className="space-y-5 animate-fade-in">
              <div>
                <label className="text-xs font-semibold text-[#44403C] block mb-2">
                  Finition Métallique / Dorure à chaud
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'gold', label: 'Or Chaud Impérial', color: '#B38728', borderClass: 'border-[#B38728]' },
                    { id: 'rose-gold', label: 'Or Rose Romantique', color: '#B76E79', borderClass: 'border-[#B76E79]' },
                    { id: 'silver', label: 'Argent Céleste', color: '#8A9BA8', borderClass: 'border-[#8A9BA8]' },
                    { id: 'matte-black', label: 'Noir Onyx Sobre', color: '#1C1917', borderClass: 'border-[#1C1917]' }
                  ].map((foil) => (
                    <button
                      key={foil.id}
                      type="button"
                      onClick={() => handleTextChange('foilFinish', foil.id as FoilFinish)}
                      className={`p-3 rounded-lg border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                        formData.foilFinish === foil.id
                          ? `${foil.borderClass} bg-[#FDFBF7] shadow-xs`
                          : 'border-[#E8E2D9] hover:bg-neutral-50'
                      }`}
                    >
                      <div
                        className="w-4 h-4 rounded-full border border-black/10 shrink-0"
                        style={{ backgroundColor: foil.color }}
                      />
                      <span className="text-xs font-medium text-[#292524]">{foil.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#44403C] block mb-1">
                    Couleur de l’enveloppe
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={formData.envelopeColor}
                      onChange={(e) => handleTextChange('envelopeColor', e.target.value)}
                      className="w-9 h-9 p-0.5 rounded border border-[#D5CCC0] cursor-pointer"
                    />
                    <span className="text-xs font-mono text-[#78716C]">{formData.envelopeColor}</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#44403C] block mb-1">
                    Couleur du sceau en cire
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={formData.sealColor}
                      onChange={(e) => handleTextChange('sealColor', e.target.value)}
                      className="w-9 h-9 p-0.5 rounded border border-[#D5CCC0] cursor-pointer"
                    />
                    <span className="text-xs font-mono text-[#78716C]">{formData.sealColor}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#44403C] block mb-1">
                  Monogramme gravé sur le sceau
                </label>
                <input
                  type="text"
                  maxLength={5}
                  value={formData.sealMonogram}
                  onChange={(e) => handleTextChange('sealMonogram', e.target.value)}
                  placeholder="Ex: C & A"
                  className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#44403C] block mb-1">
                  Dress Code & Thématique vestimentaire
                </label>
                <input
                  type="text"
                  value={formData.dressCode}
                  onChange={(e) => handleTextChange('dressCode', e.target.value)}
                  placeholder="Ex: Élégance estivale & tons pastel"
                  className="w-full text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                />
              </div>
            </div>
          )}

          {/* TAB 3: Features & Background MP3 Music */}
          {activeStep === 'features' && (
            <div className="space-y-6 animate-fade-in">
              
              {/* SECTION: MUSIQUE D'AMBIANCE & MP3 (USER REQUEST) */}
              <div className="p-4 rounded-xl border-2 border-[#9E6E49]/40 bg-[#FAF7F2] space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-[#E8E2D9]">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#9E6E49] text-white flex items-center justify-center shadow-xs">
                      <Music size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#1C1917]">
                        Musique d’Ambiance & Bande Sonore (MP3)
                      </div>
                      <div className="text-[11px] text-[#78716C]">
                        Accompagnez l’ouverture de l’invitation par une mélodie romantique
                      </div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={formData.enableMusic}
                    onChange={(e) => handleTextChange('enableMusic', e.target.checked)}
                    className="w-4 h-4 accent-[#9E6E49] cursor-pointer"
                  />
                </div>

                {formData.enableMusic && (
                  <div className="space-y-4 pt-1">
                    {/* Currently selected track banner */}
                    {formData.musicTitle && (
                      <div className="flex items-center justify-between p-3 rounded-lg bg-white border border-[#D5CCC0] text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          <Disc size={15} className="text-[#9E6E49] shrink-0 animate-spin" style={{ animationDuration: '4s' }} />
                          <div className="truncate">
                            <span className="text-[10px] text-[#78716C] block font-mono uppercase">Morceau sélectionné</span>
                            <strong className="text-[#1C1917] truncate block">{formData.musicTitle}</strong>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleTogglePreviewAudio(formData.musicUrl || '', formData.musicTitle)}
                            className="p-1.5 rounded-full bg-[#FAF8F5] border border-[#D5CCC0] text-[#9E6E49] hover:bg-[#FAF2EB] transition-colors cursor-pointer"
                            title={isStudioAudioPlaying ? 'Mettre en pause' : 'Écouter'}
                          >
                            {isStudioAudioPlaying ? <Pause size={13} /> : <Play size={13} />}
                          </button>
                          <button
                            type="button"
                            onClick={handleRemoveMusic}
                            className="p-1.5 rounded-full bg-[#FAF8F5] border border-[#D5CCC0] text-[#78716C] hover:text-red-600 transition-colors cursor-pointer"
                            title="Retirer la musique"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Mode selection tabs */}
                    <div className="flex items-center gap-1 p-1 bg-white rounded-lg border border-[#E8E2D9] text-[11px] font-medium">
                      <button
                        type="button"
                        onClick={() => setMusicTab('preset')}
                        className={`flex-1 py-1 px-2 rounded-md transition-colors cursor-pointer text-center ${
                          musicTab === 'preset' ? 'bg-[#FAF2EB] text-[#8F613F] font-semibold' : 'text-[#78716C]'
                        }`}
                      >
                        🎵 Bibliothèque
                      </button>
                      <button
                        type="button"
                        onClick={() => setMusicTab('upload')}
                        className={`flex-1 py-1 px-2 rounded-md transition-colors cursor-pointer text-center ${
                          musicTab === 'upload' ? 'bg-[#FAF2EB] text-[#8F613F] font-semibold' : 'text-[#78716C]'
                        }`}
                      >
                        📤 Télécharger MP3
                      </button>
                      <button
                        type="button"
                        onClick={() => setMusicTab('url')}
                        className={`flex-1 py-1 px-2 rounded-md transition-colors cursor-pointer text-center ${
                          musicTab === 'url' ? 'bg-[#FAF2EB] text-[#8F613F] font-semibold' : 'text-[#78716C]'
                        }`}
                      >
                        🔗 Lien Web MP3
                      </button>
                    </div>

                    {/* OPTION 1: PRESET TRACKS */}
                    {musicTab === 'preset' && (
                      <div className="space-y-2">
                        <div className="text-[11px] text-[#78716C] font-medium">
                          Choisissez un chef-d'œuvre parmi notre sélection d'art :
                        </div>
                        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                          {PRESET_TRACKS.map((preset) => {
                            const isSelected = formData.musicTitle === preset.title;
                            const isPlaying = isStudioAudioPlaying && currentPlayingUrl === preset.url;
                            return (
                              <div
                                key={preset.id}
                                className={`p-2.5 rounded-lg border flex items-center justify-between text-xs transition-colors ${
                                  isSelected
                                    ? 'border-[#9E6E49] bg-white shadow-2xs'
                                    : 'border-[#E8E2D9] bg-white/70 hover:bg-white'
                                }`}
                              >
                                <div className="min-w-0 pr-2">
                                  <div className="font-semibold text-[#1C1917] truncate">{preset.title}</div>
                                  <div className="text-[10px] text-[#78716C]">{preset.category}</div>
                                </div>

                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => handleTogglePreviewAudio(preset.url, preset.title)}
                                    className="p-1 rounded-md text-[#78716C] hover:text-[#1C1917] hover:bg-neutral-100 transition-colors"
                                    title="Écouter un extrait"
                                  >
                                    {isPlaying ? <Pause size={12} className="text-[#9E6E49]" /> : <Play size={12} />}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleSelectPreset(preset)}
                                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                                      isSelected
                                        ? 'bg-[#9E6E49] text-white'
                                        : 'bg-neutral-100 text-[#574E45] hover:bg-neutral-200'
                                    }`}
                                  >
                                    {isSelected ? 'Sélectionné ✓' : 'Choisir'}
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* OPTION 2: UPLOAD CUSTOM MP3 FILE */}
                    {musicTab === 'upload' && (
                      <div className="space-y-3">
                        <div className="text-[11px] text-[#78716C]">
                          Importez votre propre fichier musical (musique préférée, chanson d'entrée, etc.) :
                        </div>

                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="audio/mp3,audio/mpeg,audio/wav,audio/ogg,audio/m4a"
                          onChange={handleMusicFileUpload}
                          className="hidden"
                        />

                        <div
                          onClick={() => fileInputRef.current?.click()}
                          className="border-2 border-dashed border-[#C8B8A8] hover:border-[#9E6E49] bg-white p-5 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer transition-colors group"
                        >
                          <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#E8E2D9] flex items-center justify-center text-[#9E6E49] group-hover:scale-110 transition-transform mb-2">
                            <Upload size={18} />
                          </div>
                          <span className="text-xs font-semibold text-[#1C1917]">
                            Cliquez pour choisir un fichier MP3
                          </span>
                          <span className="text-[10px] text-[#78716C] mt-0.5">
                            Formats acceptés : .mp3, .wav, .m4a, .ogg (Max 15 Mo)
                          </span>
                        </div>

                        {formData.musicSource === 'upload' && formData.musicUrl && (
                          <div className="p-3 bg-white rounded-lg border border-[#D5CCC0] space-y-2 text-xs">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <FileAudio size={16} className="text-[#9E6E49]" />
                                <div>
                                  <strong className="text-[#1C1917] block">{formData.musicTitle}.mp3</strong>
                                  <span className="text-[10px] text-emerald-600 font-medium">Fichier MP3 prêt & fonctionnel</span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={handleRemoveMusic}
                                className="text-xs text-red-600 hover:underline cursor-pointer"
                              >
                                Supprimer
                              </button>
                            </div>

                            {/* Direct HTML5 Audio Player */}
                            <audio controls src={formData.musicUrl} className="w-full h-8 mt-2" />
                          </div>
                        )}
                      </div>
                    )}

                    {/* OPTION 3: EXTERNAL MP3 URL */}
                    {musicTab === 'url' && (
                      <div className="space-y-3">
                        <div className="text-[11px] text-[#78716C]">
                          Si votre morceau est hébergé en ligne (Cloud, Dropbox, serveur Web) :
                        </div>
                        <div className="flex gap-2">
                          <input
                            type="url"
                            placeholder="https://domaine.com/chanson.mp3"
                            value={formData.musicUrl || ''}
                            onChange={(e) => {
                              handleTextChange('musicUrl', e.target.value);
                              handleTextChange('musicSource', 'url');
                              if (!formData.musicTitle) {
                                handleTextChange('musicTitle', 'Musique Personnalisée');
                              }
                            }}
                            className="flex-1 text-xs px-3 py-2 rounded-lg border border-[#D5CCC0] bg-white focus:outline-hidden focus:border-[#9E6E49]"
                          />
                          <button
                            type="button"
                            onClick={() => handleTogglePreviewAudio(formData.musicUrl || '')}
                            className="px-3 py-2 rounded-lg border border-[#D5CCC0] bg-white text-xs text-[#574E45] hover:bg-[#FAF8F5] cursor-pointer"
                          >
                            Tester
                          </button>
                        </div>
                        <div>
                          <label className="text-[10px] uppercase font-mono text-[#78716C] block mb-1">
                            Titre affiché aux invités
                          </label>
                          <input
                            type="text"
                            placeholder="Ex: Notre Romance — Valse"
                            value={formData.musicTitle || ''}
                            onChange={(e) => handleTextChange('musicTitle', e.target.value)}
                            className="w-full text-xs px-3 py-1.5 rounded-lg border border-[#D5CCC0] bg-white focus:outline-hidden"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Other modules */}
              <div className="flex items-center justify-between p-3 rounded-lg border border-[#E8E2D9] bg-[#FAF8F5]">
                <div>
                  <div className="text-xs font-semibold text-[#1C1917]">Module RSVP en ligne</div>
                  <div className="text-[11px] text-[#78716C]">
                    Permet aux invités de confirmer leur présence et régimes alimentaires
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={formData.enableRsvp}
                  onChange={(e) => handleTextChange('enableRsvp', e.target.checked)}
                  className="w-4 h-4 accent-[#9E6E49] cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border border-[#E8E2D9] bg-[#FAF8F5]">
                <div>
                  <div className="text-xs font-semibold text-[#1C1917]">Compte à rebours interactif</div>
                  <div className="text-[11px] text-[#78716C]">
                    Affiche les jours, heures et secondes restants avant l’événement
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={formData.enableCountdown}
                  onChange={(e) => handleTextChange('enableCountdown', e.target.checked)}
                  className="w-4 h-4 accent-[#9E6E49] cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border border-[#E8E2D9] bg-[#FAF8F5]">
                <div>
                  <div className="text-xs font-semibold text-[#1C1917]">Palette Dress Code</div>
                  <div className="text-[11px] text-[#78716C]">
                    Affiche des pastilles chromatiques pour inspirer les tenues
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={formData.enableDressCode}
                  onChange={(e) => handleTextChange('enableDressCode', e.target.checked)}
                  className="w-4 h-4 accent-[#9E6E49] cursor-pointer"
                />
              </div>

              <div className="p-3 rounded-lg border border-[#E8E2D9] bg-[#FAF8F5] space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[#1C1917]">Lien Liste de Mariage / Cagnotte</div>
                    <div className="text-[11px] text-[#78716C]">
                      Bouton direct vers votre cagnotte (Leetchi, Lydia, Millemercis)
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={formData.enableGiftRegistry}
                    onChange={(e) => handleTextChange('enableGiftRegistry', e.target.checked)}
                    className="w-4 h-4 accent-[#9E6E49] cursor-pointer"
                  />
                </div>
                {formData.enableGiftRegistry && (
                  <input
                    type="url"
                    value={formData.giftRegistryUrl || ''}
                    onChange={(e) => handleTextChange('giftRegistryUrl', e.target.value)}
                    placeholder="https://..."
                    className="w-full text-xs px-3 py-1.5 rounded border border-[#D5CCC0] bg-white focus:outline-hidden focus:border-[#9E6E49]"
                  />
                )}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT PANE: Real-time Live Preview */}
        <div className="lg:col-span-6 sticky top-24 space-y-4">
          <div className="flex items-center justify-between px-2">
            <span className="text-xs font-semibold text-[#57534E]">
              Aperçu Invité Instantané
            </span>
            <div className="flex items-center gap-1 bg-[#F5EFE6] p-1 rounded-lg">
              <button
                onClick={() => setPreviewDevice('mobile')}
                className={`p-1.5 rounded text-xs transition-colors cursor-pointer flex items-center gap-1 ${
                  previewDevice === 'mobile' ? 'bg-white shadow-xs text-[#1C1917]' : 'text-[#78716C]'
                }`}
                title="Format Smartphone (Recommandé)"
              >
                <Smartphone size={13} />
                <span className="text-[11px]">Mobile</span>
              </button>
              <button
                onClick={() => setPreviewDevice('desktop')}
                className={`p-1.5 rounded text-xs transition-colors cursor-pointer flex items-center gap-1 ${
                  previewDevice === 'desktop' ? 'bg-white shadow-xs text-[#1C1917]' : 'text-[#78716C]'
                }`}
                title="Format Plein Écran"
              >
                <Monitor size={13} />
                <span className="text-[11px]">Large</span>
              </button>
            </div>
          </div>

          <div
            className={`mx-auto transition-all duration-300 ${
              previewDevice === 'mobile'
                ? 'max-w-sm rounded-[36px] border-[8px] border-[#292524] p-2 bg-[#292524] shadow-2xl'
                : 'w-full'
            }`}
          >
            <div className="overflow-hidden rounded-[24px] bg-[#FAF8F5]">
              <InteractiveCard
                invitation={formData}
                onShareClick={onShare}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
