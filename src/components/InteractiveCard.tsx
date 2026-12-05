import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Volume2,
  VolumeX,
  Share2,
  CheckCircle2,
  Heart,
  Gift,
  ExternalLink,
  ChevronRight,
  RotateCcw,
  QrCode,
  Layers,
  BookOpen,
  MessageCircle,
  Palette
} from 'lucide-react';
import { InvitationData, GuestResponse, WishItem, PheraItem } from '../types/invitation';
import { ResilientImage } from './ResilientImage';

interface InteractiveCardProps {
  invitation: InvitationData;
  onRsvpSubmit?: (response: GuestResponse) => void;
  onShareClick?: () => void;
}

export const InteractiveCard: React.FC<InteractiveCardProps> = ({
  invitation,
  onRsvpSubmit,
  onShareClick
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [activeTheme, setActiveTheme] = useState<'champagne' | 'rose' | 'emerald' | 'midnight'>(
    invitation.themePreset || 'champagne'
  );
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioTimer, setAudioTimer] = useState<number | null>(null);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

  // Active view tab inside the open invitation
  const [viewTab, setViewTab] = useState<'card' | 'story' | 'pherases' | 'cube' | 'wishes'>('card');
  const [activePheraIdx, setActivePheraIdx] = useState(0);
  const [activeCubeFace, setActiveCubeFace] = useState(0);
  const [cubeAngle, setCubeAngle] = useState(0);

  // Wishes state
  const [wishesList, setWishesList] = useState<WishItem[]>(invitation.wishes || [
    { id: 'w1', name: 'Famille & Amis', tag: 'Amour', text: 'Tous nos vœux de bonheur infini pour cette union merveilleuse !', likes: 14 }
  ]);
  const [newWishName, setNewWishName] = useState('');
  const [newWishText, setNewWishText] = useState('');

  // RSVP Form & Pass Modal
  const [showRsvpModal, setShowRsvpModal] = useState(false);
  const [rsvpSuccess, setRsvpSuccess] = useState(false);
  const [generatedTicket, setGeneratedTicket] = useState<{
    code: string;
    table: string;
    guestName: string;
    count: number;
    diet: string;
  } | null>(null);

  // RSVP fields
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [attending, setAttending] = useState<'confirmed' | 'declined'>('confirmed');
  const [guestCount, setGuestCount] = useState(1);
  const [dietary, setDietary] = useState<GuestResponse['dietaryPreference']>('standard');
  const [dietaryDetails, setDietaryDetails] = useState('');
  const [note, setNote] = useState('');

  // Countdown ticker
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date(`${invitation.date}T${invitation.time}:00`).getTime();
    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = targetDate - now;
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };
    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [invitation.date, invitation.time]);

  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  // Stop audio on unmount or invitation change
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (audioTimer) window.clearInterval(audioTimer);
      if (audioCtx) {
        audioCtx.close();
      }
    };
  }, [audioTimer, audioCtx]);

  // Audio Ambience: Plays custom/uploaded MP3 if present, or synthesizes a sweet melody
  const toggleAudio = () => {
    if (isAudioPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (audioTimer) window.clearInterval(audioTimer);
      if (audioCtx) {
        audioCtx.close();
        setAudioCtx(null);
      }
      setIsAudioPlaying(false);
      setAudioTimer(null);
    } else {
      if (invitation.musicUrl) {
        try {
          if (!audioRef.current) {
            audioRef.current = new Audio(invitation.musicUrl);
            audioRef.current.loop = true;
          } else {
            audioRef.current.src = invitation.musicUrl;
          }
          audioRef.current.play().then(() => {
            setIsAudioPlaying(true);
          }).catch((err) => {
            console.warn('Audio element play failed, falling back to synthesizer:', err);
            playSynthesizerMelody();
          });
        } catch (e) {
          playSynthesizerMelody();
        }
      } else {
        playSynthesizerMelody();
      }
    }
  };

  const playSynthesizerMelody = () => {
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();

      const melody = [587.33, 554.37, 493.88, 440, 392, 369.99, 392, 440, 493.88, 440, 392, 587.33, 659.25, 783.99, 587.33];
      let step = 0;

      const playNote = (freq: number) => {
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 1.3);
      };

      const timer = window.setInterval(() => {
        playNote(melody[step % melody.length]);
        step++;
      }, 460);

      setAudioCtx(ctx);
      setAudioTimer(timer);
      setIsAudioPlaying(true);
    } catch (e) {
      console.error('Audio synthesizer not supported', e);
    }
  };

  const handleOpenEnvelope = () => {
    setIsOpen(true);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#FAF0BE', '#C5A059', '#E5D7B7']
    });
  };

  const handleRsvpFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    const code = `DZ-${Math.floor(1000 + Math.random() * 9000)}`;
    const tables = ['Table Rosewood', 'Table Jasmin', 'Table Orchidée', 'Table Lys Blanc', 'Table Olivier'];
    const chosenTable = tables[Math.floor(Math.random() * tables.length)];

    const newResponse: GuestResponse = {
      id: `rsvp-${Date.now()}`,
      name: guestName,
      email: guestEmail || 'invite@invitadz.com',
      status: attending,
      guestsCount: guestCount,
      dietaryPreference: dietary,
      dietaryDetails: dietaryDetails.trim() || undefined,
      note: note.trim() || undefined,
      respondedAt: 'À l’instant',
      ticketCode: code,
      tableNumber: chosenTable
    };

    if (onRsvpSubmit) onRsvpSubmit(newResponse);

    setGeneratedTicket({
      code,
      table: chosenTable,
      guestName: guestName,
      count: guestCount,
      diet: dietary
    });

    setRsvpSuccess(true);
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#B38728', '#E6A15C', '#8C9E89', '#F7D070', '#E8A0A8']
    });
  };

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWishName.trim() || !newWishText.trim()) return;

    const newWish: WishItem = {
      id: `wish-${Date.now()}`,
      name: newWishName.trim(),
      tag: 'Bénédiction',
      text: newWishText.trim(),
      likes: 1
    };

    setWishesList([newWish, ...wishesList]);
    setNewWishName('');
    setNewWishText('');
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
  };

  const handleLikeWish = (id: string) => {
    setWishesList((prev) =>
      prev.map((w) => (w.id === id ? { ...w, likes: w.likes + 1 } : w))
    );
  };

  // Generate .ics calendar download
  const handleDownloadIcs = () => {
    const [year, month, day] = invitation.date.split('-');
    const [hours, minutes] = invitation.time.split(':');
    const startIso = `${year}${month}${day}T${hours}${minutes}00`;
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//InvitaDZ Digital Invitations//FR
BEGIN:VEVENT
UID:${invitation.id}@invitadz.com
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART:${startIso}
SUMMARY:${invitation.title} - ${invitation.subtitle}
DESCRIPTION:${invitation.message}
LOCATION:${invitation.venueName}, ${invitation.venueAddress}, ${invitation.venueCity}
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `invitation-${invitation.id}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Theme styling selector
  const getThemeColors = () => {
    switch (activeTheme) {
      case 'rose':
        return {
          bgGrad: 'from-[#FFF7F8] to-[#F5E5E9]',
          cardBg: 'bg-[#FFFDFB]',
          foilClass: 'rose-gold-foil',
          accent: '#B76E79',
          accentLight: '#FBD5D7'
        };
      case 'emerald':
        return {
          bgGrad: 'from-[#0D261E] to-[#071712]',
          cardBg: 'bg-[#0E2820]',
          foilClass: 'foil-gold',
          accent: '#D4AF37',
          accentLight: '#F5E29E',
          dark: true
        };
      case 'midnight':
        return {
          bgGrad: 'from-[#1A1513] to-[#0F0C0A]',
          cardBg: 'bg-[#1C1714]',
          foilClass: 'foil-gold',
          accent: '#D4AF37',
          accentLight: '#F5D67B',
          dark: true
        };
      case 'champagne':
      default:
        return {
          bgGrad: 'from-[#FAF6EF] to-[#EFE4D3]',
          cardBg: 'bg-[#FFFEFB]',
          foilClass: 'foil-gold',
          accent: '#B08D57',
          accentLight: '#EAD9B6'
        };
    }
  };

  const themeColors = getThemeColors();

  // Format date in French
  const formattedDate = new Date(`${invitation.date}T12:00:00`).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="relative w-full max-w-xl mx-auto">
      {/* Top Floating Controls Bar */}
      <div className="flex items-center justify-between mb-3 px-2 text-xs text-[#78716C]">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#1C1917]">{invitation.title}</span>
          <span>·</span>
          <span>{isOpen ? (isFlipped ? 'Verso (Programme)' : 'Recto (Carte)') : 'Enveloppe scellée'}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme Switcher Dots */}
          <div className="flex items-center gap-1.5 p-1 bg-white/70 rounded-full border border-[#E8E2D9] shadow-2xs">
            <button
              onClick={() => setActiveTheme('champagne')}
              className={`w-4 h-4 rounded-full border transition-transform ${
                activeTheme === 'champagne' ? 'scale-125 border-[#9E6E49] shadow-xs' : 'border-black/20'
              }`}
              style={{ background: 'linear-gradient(135deg,#C9A86A,#8F6F2E)' }}
              title="Champagne Gold"
            />
            <button
              onClick={() => setActiveTheme('rose')}
              className={`w-4 h-4 rounded-full border transition-transform ${
                activeTheme === 'rose' ? 'scale-125 border-[#B76E79] shadow-xs' : 'border-black/20'
              }`}
              style={{ background: 'linear-gradient(135deg,#E8A0A8,#9E2B4A)' }}
              title="Blush Rose"
            />
            <button
              onClick={() => setActiveTheme('emerald')}
              className={`w-4 h-4 rounded-full border transition-transform ${
                activeTheme === 'emerald' ? 'scale-125 border-[#D4AF37] shadow-xs' : 'border-black/20'
              }`}
              style={{ background: 'linear-gradient(135deg,#1E4332,#0E2A23)' }}
              title="Royal Emerald"
            />
            <button
              onClick={() => setActiveTheme('midnight')}
              className={`w-4 h-4 rounded-full border transition-transform ${
                activeTheme === 'midnight' ? 'scale-125 border-[#D4AF37] shadow-xs' : 'border-black/20'
              }`}
              style={{ background: 'linear-gradient(135deg,#2A1F18,#120A07)' }}
              title="Midnight Onyx"
            />
          </div>

          {/* Audio Ambience Synthesizer & MP3 Player */}
          <button
            onClick={toggleAudio}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] transition-colors cursor-pointer max-w-[160px] truncate ${
              isAudioPlaying
                ? 'bg-[#9E6E49] text-white border-[#9E6E49]'
                : 'bg-white/80 border-[#D5CCC0] text-[#574E45] hover:bg-white'
            }`}
            title={invitation.musicTitle ? `Musique : ${invitation.musicTitle}` : "Mélodie d'ambiance"}
          >
            {isAudioPlaying ? <Volume2 size={12} className="text-[#F6E27A] shrink-0" /> : <VolumeX size={12} className="shrink-0" />}
            <span className="truncate">
              {isAudioPlaying
                ? (invitation.musicTitle ? `${invitation.musicTitle} ♫` : 'Musique ON')
                : (invitation.musicTitle ? `${invitation.musicTitle}` : 'Ambiance')}
            </span>
          </button>

          {isOpen && (
            <button
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 border border-[#D5CCC0] text-[#574E45] hover:bg-white text-[11px] transition-colors cursor-pointer"
              title="Refermer l'enveloppe"
            >
              <RotateCcw size={11} />
              <span>Refermer</span>
            </button>
          )}

          <button
            onClick={onShareClick}
            className="p-1.5 rounded-full bg-white/80 border border-[#D5CCC0] text-[#574E45] hover:bg-white transition-colors cursor-pointer"
            title="Partager"
          >
            <Share2 size={12} />
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div
        className={`relative min-h-[580px] bg-gradient-to-b ${themeColors.bgGrad} p-4 sm:p-7 rounded-3xl border border-[#DCD5C9] shadow-xl overflow-hidden flex flex-col items-center justify-center transition-all duration-500`}
      >
        {/* Floating Petals Ambient layer (from user templates) */}
        {invitation.hasFallingPetals && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-40">
            <div className="absolute top-2 left-6 text-sm animate-bounce" style={{ animationDuration: '4s' }}>🌸</div>
            <div className="absolute top-12 right-10 text-xs animate-bounce" style={{ animationDuration: '6s' }}>✨</div>
            <div className="absolute top-1/2 left-4 text-xs animate-pulse">🍂</div>
            <div className="absolute bottom-8 right-6 text-sm animate-bounce" style={{ animationDuration: '5s' }}>🌸</div>
          </div>
        )}

        {/* ---------------- STATE 1: UNOPENED ENVELOPE ---------------- */}
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-md flex flex-col items-center text-center z-10"
          >
            {/* Visual envelope representation */}
            <div
              onClick={handleOpenEnvelope}
              className="relative w-full aspect-[4/3] rounded-2xl p-6 flex flex-col items-center justify-between cursor-pointer transition-transform duration-300 hover:scale-[1.02] envelope-shadow group"
              style={{ backgroundColor: invitation.envelopeColor }}
            >
              {/* Envelope flap geometry */}
              <div
                className="absolute inset-x-0 top-0 h-1/2 border-b border-[#D5CCC0] opacity-80 pointer-events-none"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background: 'linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.01) 100%)'
                }}
              />

              {/* Recipient tag */}
              <div className="mt-4 z-10">
                <span className="text-[10px] uppercase tracking-widest text-[#78716C] font-mono">
                  INVITATION DIGITALE DE PRESTIGE
                </span>
                <p className="font-serif-cormorant text-xl text-[#292524] italic mt-1">
                  À l’attention de nos convives d’honneur
                </p>
              </div>

              {/* The 3D Wax Seal with Monogram */}
              <div className="my-auto z-20 flex flex-col items-center">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-white font-serif-cormorant text-xl font-bold shadow-xl transition-transform duration-300 group-hover:scale-110 relative"
                  style={{
                    backgroundColor: invitation.sealColor,
                    boxShadow: '0 8px 24px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -3px 6px rgba(0,0,0,0.35)'
                  }}
                >
                  <div className="absolute inset-1.5 rounded-full border border-white/30" />
                  <span className="tracking-widest drop-shadow-md select-none font-serif text-lg">
                    {invitation.sealMonogram || 'A'}
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xs text-[#57534E] font-medium bg-white/80 backdrop-blur-xs px-3.5 py-1 rounded-full shadow-xs">
                  <Sparkles size={12} className="text-[#B38728]" />
                  <span>Touchez le sceau pour ouvrir</span>
                </div>
              </div>

              {/* Bottom stamp */}
              <div className="z-10 text-[10px] text-[#A8A29E] tracking-wider uppercase font-mono">
                {invitation.venueCity} · {invitation.date.split('-')[0]}
              </div>
            </div>

            <p className={`mt-5 text-xs max-w-xs leading-relaxed ${themeColors.dark ? 'text-white/75' : 'text-[#78716C]'}`}>
              Animation d'ouverture interactive avec décachetage du cachet en cire et son d’accueil.
            </p>
          </motion.div>
        )}

        {/* ---------------- STATE 2: OPEN INVITATION SUITE ---------------- */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-md flex flex-col items-center z-10"
          >
            
            {/* View Sub-Tabs (Carte 3D · Notre Histoire · Vœux / Pheras) */}
            <div className="flex items-center gap-1 p-1 bg-black/10 backdrop-blur-md rounded-full mb-4 text-[11px] font-medium overflow-x-auto max-w-full">
              <button
                onClick={() => setViewTab('card')}
                className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                  viewTab === 'card' ? 'bg-white text-[#1C1917] shadow-xs font-semibold' : 'text-[#574E45] hover:text-[#1C1917]'
                }`}
              >
                Carte Invitation
              </button>
              {invitation.story && invitation.story.length > 0 && (
                <button
                  onClick={() => setViewTab('story')}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    viewTab === 'story' ? 'bg-white text-[#1C1917] shadow-xs font-semibold' : 'text-[#574E45] hover:text-[#1C1917]'
                  }`}
                >
                  Notre Histoire
                </button>
              )}
              {invitation.pherases && invitation.pherases.length > 0 && (
                <button
                  onClick={() => setViewTab('pherases')}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    viewTab === 'pherases' ? 'bg-white text-[#1C1917] shadow-xs font-semibold' : 'text-[#574E45] hover:text-[#1C1917]'
                  }`}
                >
                  7 Pheras Vœux
                </button>
              )}
              {(invitation.hasCube3D || invitation.category === 'birthday' || (invitation.gallery && invitation.gallery.length > 0)) && (
                <button
                  onClick={() => setViewTab('cube')}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    viewTab === 'cube' ? 'bg-white text-[#1C1917] shadow-xs font-semibold' : 'text-[#574E45] hover:text-[#1C1917]'
                  }`}
                >
                  Moments 3D (Cube)
                </button>
              )}
              <button
                onClick={() => setViewTab('wishes')}
                className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                  viewTab === 'wishes' ? 'bg-white text-[#1C1917] shadow-xs font-semibold' : 'text-[#574E45] hover:text-[#1C1917]'
                }`}
              >
                Livre d’or ({wishesList.length})
              </button>
            </div>

            {/* TAB 1: 3D FLIPPABLE INVITATION CARD */}
            {viewTab === 'card' && (
              <div className="w-full perspective-1200">
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full preserve-3d relative"
                >
                  <div
                    className={`w-full ${themeColors.cardBg} rounded-2xl p-6 sm:p-7 card-shadow-lux border ${
                      themeColors.dark ? 'border-white/15 text-white' : 'border-[#E7DFD5] text-[#2A231C]'
                    } relative`}
                    style={{ transform: isFlipped ? 'rotateY(180deg)' : 'none' }}
                  >
                    {/* 3D Flip Toggle Header */}
                    <div className={`flex items-center justify-between mb-4 pb-2 border-b ${themeColors.dark ? 'border-white/15' : 'border-black/10'}`}>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]">
                        {isFlipped ? 'VERSO · DÉROULÉ DE LA CÉLÉBRATION' : 'RECTO · FAIRE-PART'}
                      </span>
                      <button
                        onClick={() => setIsFlipped(!isFlipped)}
                        className={`text-[11px] hover:underline flex items-center gap-1 font-medium cursor-pointer ${
                          themeColors.dark ? 'text-[#F5DF98]' : 'text-[#9E6E49]'
                        }`}
                      >
                        <span>{isFlipped ? 'Voir le Recto' : 'Retourner la carte →'}</span>
                      </button>
                    </div>

                    {/* FRONT FACE */}
                    {!isFlipped && (
                      <div className="space-y-5 text-center">
                        {/* Monogram Seal */}
                        <div className={`w-14 h-14 mx-auto rounded-full border border-[#D4AF37] flex items-center justify-center font-serif text-lg ${
                          themeColors.dark ? 'text-[#F5DF98] bg-white/10' : 'text-[#B38728] bg-white/60'
                        }`}>
                          {invitation.sealMonogram || 'A·B'}
                        </div>

                        <div>
                          {invitation.age && (
                            <span className="inline-block px-3 py-0.5 rounded-full bg-[#FAF2EB] text-[#9E6E49] border border-[#D4AF37]/40 text-xs font-serif font-bold mb-1.5 shadow-2xs">
                              {invitation.age} Ans de Lumière
                            </span>
                          )}
                          <p className={`text-[10px] uppercase tracking-widest font-mono mb-1 ${
                            themeColors.dark ? 'text-white/65' : 'text-[#78716C]'
                          }`}>
                            {invitation.subtitle}
                          </p>
                          <h2 className={`text-3xl sm:text-4xl font-serif-cormorant font-normal tracking-wide ${themeColors.foilClass}`}>
                            {invitation.title}
                          </h2>
                          <p className={`italic font-serif-cormorant text-base mt-1 ${
                            themeColors.dark ? 'text-white/75' : 'text-[#78716C]'
                          }`}>
                            {invitation.hosts}
                          </p>
                        </div>

                        {invitation.imageUrl && (
                          <div className={`rounded-xl overflow-hidden border shadow-xs aspect-[16/9] relative group ${
                            themeColors.dark ? 'border-white/15' : 'border-black/10'
                          }`}>
                            <ResilientImage
                              src={invitation.imageUrl}
                              alt={invitation.title}
                              fallbackLabel={invitation.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                        )}

                        <p className={`leading-relaxed font-serif-cormorant italic text-[16px] px-2 ${
                          themeColors.dark ? 'text-white/85' : 'text-[#574E45]'
                        }`}>
                          « {invitation.message} »
                        </p>

                        {/* Countdown Ticker */}
                        {invitation.enableCountdown && (
                          <div className={`py-2.5 px-4 rounded-xl border text-center ${
                            themeColors.dark ? 'bg-white/5 border-white/15' : 'bg-black/5 border-black/10'
                          }`}>
                            <span className={`text-[9px] uppercase tracking-wider font-mono block mb-1 ${
                              themeColors.dark ? 'text-white/60' : 'text-[#78716C]'
                            }`}>
                              Compte à rebours
                            </span>
                            <div className="flex items-center justify-center gap-3 font-mono tabular-nums text-xs">
                              <div><strong className="text-sm">{timeLeft.days}</strong> <span className={`text-[9px] ${themeColors.dark ? 'text-white/60' : 'text-[#78716C]'}`}>Jours</span></div>
                              <span>:</span>
                              <div><strong className="text-sm">{String(timeLeft.hours).padStart(2, '0')}</strong> <span className={`text-[9px] ${themeColors.dark ? 'text-white/60' : 'text-[#78716C]'}`}>H</span></div>
                              <span>:</span>
                              <div><strong className="text-sm">{String(timeLeft.minutes).padStart(2, '0')}</strong> <span className={`text-[9px] ${themeColors.dark ? 'text-white/60' : 'text-[#78716C]'}`}>Min</span></div>
                              <span>:</span>
                              <div><strong className={`text-sm ${themeColors.dark ? 'text-[#F5DF98]' : 'text-[#9E6E49]'}`}>{String(timeLeft.seconds).padStart(2, '0')}</strong> <span className={`text-[9px] ${themeColors.dark ? 'text-white/60' : 'text-[#78716C]'}`}>Sec</span></div>
                            </div>
                          </div>
                        )}

                        {/* Logistics */}
                        <div className={`space-y-2 py-3 border-y text-left text-xs ${
                          themeColors.dark ? 'border-white/15 text-white/85' : 'border-black/10 text-[#574E45]'
                        }`}>
                          <div className="flex items-center gap-2.5">
                            <Calendar size={14} className="text-[#D4AF37] shrink-0" />
                            <span><strong className="capitalize">{formattedDate}</strong> à {invitation.time}</span>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <MapPin size={14} className="text-[#D4AF37] shrink-0 mt-0.5" />
                            <div>
                              <div className={`font-semibold ${themeColors.dark ? 'text-white' : 'text-[#1C1917]'}`}>
                                {invitation.venueName}
                              </div>
                              <div className={themeColors.dark ? 'text-white/65' : 'text-[#78716C]'}>
                                {invitation.venueAddress}, {invitation.venueCity}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Dress Code Swatches */}
                        {invitation.enableDressCode && invitation.dressCode && (
                          <div className={`p-2.5 rounded-xl border text-center text-xs ${
                            themeColors.dark ? 'bg-white/5 border-white/15' : 'bg-black/5 border-black/10'
                          }`}>
                            <span className={`text-[9px] uppercase tracking-wider font-mono block mb-1 ${
                              themeColors.dark ? 'text-white/70' : 'text-[#78716C]'
                            }`}>
                              Dress Code : {invitation.dressCode}
                            </span>
                            {invitation.dressCodeColors && invitation.dressCodeColors.length > 0 && (
                              <div className="flex items-center justify-center gap-2 mt-1.5">
                                {invitation.dressCodeColors.map((color, idx) => (
                                  <div
                                    key={idx}
                                    className="w-4 h-4 rounded-full border border-white/30 shadow-2xs"
                                    style={{ backgroundColor: color }}
                                    title={color}
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* BACK FACE (Order of the Day / Schedule timeline) */}
                    {isFlipped && (
                      <div className="space-y-5">
                        <div className="text-center">
                          <span className="text-[9px] font-mono uppercase tracking-widest text-[#D4AF37]">
                            HORAIRES & PROGRAMME
                          </span>
                          <h3 className="text-2xl font-serif-cormorant font-semibold mt-1">
                            Déroulé de la Célébration
                          </h3>
                          <div className="w-16 h-px bg-[#D4AF37] mx-auto mt-2 opacity-60" />
                        </div>

                        {invitation.schedule && invitation.schedule.length > 0 ? (
                          <div className={`space-y-3.5 relative before:absolute before:inset-y-0 before:left-3 before:w-px text-xs ${
                            themeColors.dark ? 'before:bg-white/20' : 'before:bg-[#DCD5C9]'
                          }`}>
                            {invitation.schedule.map((item, idx) => (
                              <div key={idx} className="relative pl-7">
                                <div className="absolute left-1.5 top-1.5 w-3 h-3 rounded-full bg-white border-2 border-[#9E6E49] -translate-x-1/2" />
                                <div className="flex items-baseline gap-2">
                                  <span className={`font-mono font-semibold ${themeColors.dark ? 'text-[#F5DF98]' : 'text-[#1C1917]'}`}>{item.time}</span>
                                  <span className={`font-medium ${themeColors.dark ? 'text-white' : 'text-[#292524]'}`}>{item.title}</span>
                                </div>
                                {item.location && (
                                  <div className="text-[11px] text-[#D4AF37] font-medium">{item.location}</div>
                                )}
                                {item.description && (
                                  <p className={`mt-0.5 leading-snug ${themeColors.dark ? 'text-white/70' : 'text-[#78716C]'}`}>{item.description}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className={`text-xs text-center ${themeColors.dark ? 'text-white/70' : 'text-[#78716C]'}`}>
                            Aucun horaire spécifique renseigné.
                          </p>
                        )}

                        <div className={`pt-3 border-t text-center ${themeColors.dark ? 'border-white/15' : 'border-black/10'}`}>
                          <button
                            onClick={() => setIsFlipped(false)}
                            className={`px-4 py-2 rounded-full border text-xs font-medium cursor-pointer transition-colors ${
                              themeColors.dark
                                ? 'border-white/25 text-white hover:bg-white/10'
                                : 'border-[#D5CCC0] text-[#4A4036] hover:bg-neutral-50'
                            }`}
                          >
                            ← Revenir au faire-part
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Primary Action Buttons */}
                    <div className={`flex flex-col gap-2 mt-5 pt-4 border-t ${themeColors.dark ? 'border-white/15' : 'border-black/10'}`}>
                      {invitation.enableRsvp && (
                        <button
                          onClick={() => setShowRsvpModal(true)}
                          className="w-full py-2.5 px-4 rounded-xl bg-[#9E6E49] text-white text-xs font-semibold hover:bg-[#8B5E3C] transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Sparkles size={13} className="text-[#F6E27A]" />
                          <span>Confirmer ma présence (RSVP)</span>
                        </button>
                      )}

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={handleDownloadIcs}
                          className={`py-2 px-3 rounded-xl border text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                            themeColors.dark
                              ? 'border-white/20 text-white/90 hover:bg-white/10'
                              : 'border-[#D5CCC0] text-[#44403C] hover:bg-black/5'
                          }`}
                        >
                          <Calendar size={12} />
                          <span>Calendrier</span>
                        </button>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            `${invitation.venueName} ${invitation.venueAddress} ${invitation.venueCity}`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className={`py-2 px-3 rounded-xl border text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer text-center ${
                            themeColors.dark
                              ? 'border-white/20 text-white/90 hover:bg-white/10'
                              : 'border-[#D5CCC0] text-[#44403C] hover:bg-black/5'
                          }`}
                        >
                          <MapPin size={12} />
                          <span>Itinéraire GPS</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}

            {/* TAB 2: STORY TIMELINE */}
            {viewTab === 'story' && invitation.story && (
              <div className="w-full bg-white rounded-2xl p-6 card-shadow-lux border border-[#E7DFD5] space-y-4 animate-fade-in">
                <div className="text-center pb-2 border-b border-[#EFE8DF]">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#9E6E49]">NOTRE CHEMIN</span>
                  <h3 className="text-2xl font-serif-cormorant font-semibold text-[#1C1917]">L’Histoire de notre Amour</h3>
                </div>

                <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-3 before:w-px before:bg-[#DCD5C9]">
                  {invitation.story.map((st, idx) => (
                    <div key={idx} className="relative pl-7 text-xs">
                      <div className="absolute left-1.5 top-1.5 w-3 h-3 rounded-full bg-white border-2 border-[#9E6E49] -translate-x-1/2" />
                      <span className="font-mono text-[10px] text-[#9E6E49] font-bold block">{st.date}</span>
                      <h4 className="font-semibold text-sm text-[#1C1917] mt-0.5">{st.title}</h4>
                      <p className="text-[#574E45] mt-1 leading-relaxed">{st.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: 7 PHERAS SAPTAPADI (for royal Hindu / traditional celebrations) */}
            {viewTab === 'pherases' && invitation.pherases && (
              <div className="w-full bg-white rounded-2xl p-6 card-shadow-lux border border-[#E7DFD5] space-y-4 animate-fade-in">
                <div className="text-center pb-2 border-b border-[#EFE8DF]">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#9E6E49]">SAPTAPADI · SEPT VŒUX</span>
                  <h3 className="text-2xl font-serif-cormorant font-semibold text-[#1C1917]">Les 7 Pheras Sacrés</h3>
                </div>

                {/* Step dots */}
                <div className="flex justify-center gap-1.5">
                  {invitation.pherases.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActivePheraIdx(i)}
                      className={`w-7 h-7 rounded-full text-xs font-serif font-bold transition-all cursor-pointer ${
                        activePheraIdx === i
                          ? 'bg-[#9E6E49] text-white shadow-xs scale-110'
                          : 'bg-[#FAF8F5] border border-[#D5CCC0] text-[#574E45]'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                {/* Active Phera Box */}
                {invitation.pherases[activePheraIdx] && (
                  <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#E8E2D9] text-center space-y-2">
                    {invitation.pherases[activePheraIdx].sanskrit && (
                      <p className="font-serif italic text-sm text-[#9E6E49]">
                        {invitation.pherases[activePheraIdx].sanskrit}
                      </p>
                    )}
                    <h4 className="font-semibold text-base text-[#1C1917]">
                      {invitation.pherases[activePheraIdx].title}
                    </h4>
                    <p className="text-xs text-[#574E45] leading-relaxed">
                      {invitation.pherases[activePheraIdx].desc}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* TAB: 3D CUBE & MOMENTS (Celebration & Birthdays) */}
            {viewTab === 'cube' && (
              <div className="w-full bg-white rounded-2xl p-6 card-shadow-lux border border-[#E7DFD5] space-y-5 animate-fade-in text-center">
                <div className="pb-2 border-b border-[#EFE8DF]">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#9E6E49]">
                    MOMENTS 3D EN 6 FACES
                  </span>
                  <h3 className="text-2xl font-serif-cormorant font-semibold text-[#1C1917] mt-0.5">
                    {invitation.age ? `${invitation.age} Ans d'Émotions & de Souvenirs` : 'Le Cube des Souvenirs'}
                  </h3>
                  <p className="text-xs text-[#78716C] mt-1">
                    Faites pivoter le cube pour découvrir chaque facette de la célébration.
                  </p>
                </div>

                {/* The Interactive Cube Visualization */}
                <div className="py-4 flex flex-col items-center">
                  <div
                    onClick={() => {
                      setCubeAngle((prev) => prev + 90);
                      setActiveCubeFace((prev) => (prev + 1) % 6);
                      confetti({ particleCount: 25, spread: 50, origin: { y: 0.6 } });
                    }}
                    className="relative w-44 h-44 rounded-2xl border-2 border-[#D4AF37] shadow-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-transform duration-700 hover:scale-105"
                    style={{
                      transform: `perspective(800px) rotateY(${cubeAngle}deg) rotateX(-10deg)`,
                      background: [
                        'linear-gradient(135deg,#FDF1E5,#F8E3D1)',
                        'linear-gradient(135deg,#FBEEF0,#F6DFE4)',
                        'linear-gradient(135deg,#F5F1E2,#EEE3C6)',
                        'linear-gradient(135deg,#F2EEFB,#E6DFF7)',
                        'linear-gradient(135deg,#EAF5F0,#DCEFE6)',
                        'linear-gradient(135deg,#F0F4FA,#E2EBF6)'
                      ][activeCubeFace]
                    }}
                  >
                    <span className="text-4xl drop-shadow-sm animate-bounce" style={{ animationDuration: '2.5s' }}>
                      {['🎂', '🥂', '✨', '💫', '🎁', '📸'][activeCubeFace]}
                    </span>
                    <strong className="text-sm text-[#2E2A26] font-serif font-bold mt-2">
                      {[
                        'Gâteau & Bougies',
                        'Le Grand Toast',
                        'Pluie de Confettis',
                        'Piste de Danse',
                        'Boîte à Surprises',
                        'Souvenirs Inoubliables'
                      ][activeCubeFace]}
                    </strong>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#9E6E49] mt-1">
                      Face {activeCubeFace + 1} / 6 · Cliquez
                    </span>
                  </div>

                  {/* Face selector buttons */}
                  <div className="flex items-center gap-1.5 mt-5">
                    {['🎂 Gâteau', '🥂 Toast', '✨ Confettis', '💫 Danse', '🎁 Cadeaux', '📸 Photos'].map((label, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveCubeFace(idx);
                          setCubeAngle(idx * 90);
                        }}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-medium transition-all cursor-pointer ${
                          activeCubeFace === idx
                            ? 'bg-[#9E6E49] text-white shadow-xs'
                            : 'bg-[#FAF8F5] text-[#574E45] border border-[#E8E2D9]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* If gallery photos exist, show them */}
                {invitation.gallery && invitation.gallery.length > 0 && (
                  <div className="pt-3 border-t border-[#EFE8DF] space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#78716C] block">
                      Instantanés du couple / de l’hôte
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {invitation.gallery.map((g, i) => (
                        <div key={i} className="rounded-lg overflow-hidden border border-[#D5CCC0] aspect-square relative group">
                          <ResilientImage src={g.src} alt={g.caption} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-1 text-[9px] text-white text-center font-medium">
                            {g.caption}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: WISHES / LIVRE D'OR */}
            {viewTab === 'wishes' && (
              <div className="w-full bg-white rounded-2xl p-6 card-shadow-lux border border-[#E7DFD5] space-y-4 animate-fade-in">
                <div className="text-center pb-2 border-b border-[#EFE8DF]">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#9E6E49]">LIVRE D’OR NUMÉRIQUE</span>
                  <h3 className="text-2xl font-serif-cormorant font-semibold text-[#1C1917]">Mots d’Amour & Bénédictions</h3>
                </div>

                {/* Form to post wish */}
                <form onSubmit={handleAddWish} className="space-y-2.5 p-3 bg-[#FAF8F5] rounded-xl border border-[#E8E2D9]">
                  <input
                    type="text"
                    required
                    placeholder="Votre nom / Famille..."
                    value={newWishName}
                    onChange={(e) => setNewWishName(e.target.value)}
                    className="w-full text-xs px-3 py-1.5 rounded-lg border border-[#D5CCC0] bg-white focus:outline-hidden"
                  />
                  <textarea
                    rows={2}
                    required
                    placeholder="Laissez un mot d’affection aux mariés..."
                    value={newWishText}
                    onChange={(e) => setNewWishText(e.target.value)}
                    className="w-full text-xs px-3 py-1.5 rounded-lg border border-[#D5CCC0] bg-white focus:outline-hidden resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-1.5 rounded-lg bg-[#9E6E49] text-white text-xs font-medium hover:bg-[#8B5E3C] transition-colors cursor-pointer"
                  >
                    Publier mon vœu ♡
                  </button>
                </form>

                {/* Wishes stream */}
                <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                  {wishesList.map((w) => (
                    <div key={w.id} className="p-3 bg-[#FAF8F5] rounded-xl border border-[#EFE8DF] text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <strong className="text-[#1C1917]">{w.name}</strong>
                        <button
                          onClick={() => handleLikeWish(w.id)}
                          className="flex items-center gap-1 text-[11px] text-[#9E6E49] hover:opacity-80 cursor-pointer"
                        >
                          <Heart size={11} fill="#9E6E49" />
                          <span>{w.likes}</span>
                        </button>
                      </div>
                      <p className="text-[#574E45] italic">« {w.text} »</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </motion.div>
        )}
      </div>

      {/* RSVP MODAL / SHAGUN PASS TICKET GENERATOR */}
      {showRsvpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-[#E8E2D9] max-h-[90vh] overflow-y-auto">
            {rsvpSuccess && generatedTicket ? (
              <div className="space-y-4 text-center py-2 animate-fade-in">
                <CheckCircle2 size={44} className="text-[#8C9E89] mx-auto" />
                <h4 className="text-2xl font-serif-cormorant font-bold text-[#1C1917]">
                  Votre réponse est enregistrée !
                </h4>
                <p className="text-xs text-[#78716C]">
                  Voici votre pass d'accès numérique officiel à présenter à l'accueil de la cérémonie.
                </p>

                {/* Ticket Pass with Dashed notch styling */}
                <div className="bg-[#FAF7F0] border-2 border-dashed border-[#B38728] rounded-2xl p-5 text-left space-y-3 relative overflow-hidden">
                  <div className="flex items-center justify-between border-b border-[#D5CCC0] pb-2">
                    <div>
                      <div className="text-[10px] font-mono text-[#9E6E49] uppercase">PASS CONVIVE OFFICIEL</div>
                      <div className="font-serif-cormorant text-lg font-bold text-[#1C1917]">{generatedTicket.guestName}</div>
                    </div>
                    <div className="font-mono text-xs font-bold text-[#9E6E49] bg-white px-2.5 py-1 rounded-md border border-[#D5CCC0]">
                      {generatedTicket.code}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-[#574E45]">
                    <div>
                      <span className="text-[10px] text-[#78716C] block">Couvert(s)</span>
                      <strong>{generatedTicket.count} personne(s)</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#78716C] block">Placement suggéré</span>
                      <strong>{generatedTicket.table}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#78716C] block">Régime alimentaire</span>
                      <strong className="capitalize">{generatedTicket.diet.replace('_', ' ')}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#78716C] block">Date</span>
                      <strong>{invitation.date}</strong>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#D5CCC0] flex items-center justify-between text-[11px] text-[#78716C]">
                    <span>{invitation.venueName}</span>
                    <span className="font-mono">VALIDÉ ✓</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setShowRsvpModal(false);
                    setRsvpSuccess(false);
                  }}
                  className="w-full py-2.5 rounded-full bg-[#9E6E49] text-white text-xs font-semibold hover:bg-[#8B5E3C] transition-colors cursor-pointer"
                >
                  Fermer & Retourner à l’invitation
                </button>
              </div>
            ) : (
              <form onSubmit={handleRsvpFormSubmit} className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#E8E2D9] pb-3">
                  <div>
                    <h4 className="text-xl font-serif-cormorant font-bold text-[#1C1917]">
                      Confirmer ma présence (RSVP)
                    </h4>
                    <p className="text-xs text-[#78716C]">{invitation.title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowRsvpModal(false)}
                    className="text-xs text-[#78716C] hover:text-[#1C1917] p-1 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                {/* Attending choice */}
                <div>
                  <label className="text-xs font-semibold text-[#44403C] block mb-1.5">
                    Serez-vous des nôtres ?
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setAttending('confirmed')}
                      className={`py-2 px-3 text-xs rounded-xl border font-medium transition-colors cursor-pointer ${
                        attending === 'confirmed'
                          ? 'border-[#9E6E49] bg-[#FAF2EB] text-[#8F613F] font-semibold'
                          : 'border-[#E8E2D9] text-[#78716C]'
                      }`}
                    >
                      Oui, avec joie !
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('declined')}
                      className={`py-2 px-3 text-xs rounded-xl border font-medium transition-colors cursor-pointer ${
                        attending === 'declined'
                          ? 'border-[#78716C] bg-neutral-100 text-[#1C1917] font-semibold'
                          : 'border-[#E8E2D9] text-[#78716C]'
                      }`}
                    >
                      Non, avec regrets
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#44403C] block mb-1">
                    Prénom & Nom *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Yasmine & Mehdi"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#44403C] block mb-1">
                    Adresse e-mail ou WhatsApp
                  </label>
                  <input
                    type="text"
                    placeholder="votre.email@exemple.com"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden focus:border-[#9E6E49]"
                  />
                </div>

                {attending === 'confirmed' && (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-xs font-semibold text-[#44403C] block mb-1">
                          Places
                        </label>
                        <select
                          value={guestCount}
                          onChange={(e) => setGuestCount(Number(e.target.value))}
                          className="w-full text-xs px-3 py-2 rounded-xl border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden"
                        >
                          <option value={1}>1 personne</option>
                          <option value={2}>2 personnes (+1)</option>
                          <option value={3}>3 personnes</option>
                          <option value={4}>4 personnes</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-[#44403C] block mb-1">
                          Régime traiteur
                        </label>
                        <select
                          value={dietary}
                          onChange={(e) => setDietary(e.target.value as GuestResponse['dietaryPreference'])}
                          className="w-full text-xs px-3 py-2 rounded-xl border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden"
                        >
                          <option value="standard">Standard</option>
                          <option value="halal">Halal</option>
                          <option value="vegetarian">Végétarien</option>
                          <option value="gluten_free">Sans gluten</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-[#44403C] block mb-1">
                        Allergies particulières (optionnel)
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Fruits de mer, arachides..."
                        value={dietaryDetails}
                        onChange={(e) => setDietaryDetails(e.target.value)}
                        className="w-full text-xs px-3 py-2 rounded-xl border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="text-xs font-semibold text-[#44403C] block mb-1">
                    Un mot pour les hôtes
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Vos félicitations ou demandes de chansons..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-[#D5CCC0] bg-[#FAF8F5] focus:outline-hidden resize-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E8E2D9]">
                  <button
                    type="button"
                    onClick={() => setShowRsvpModal(false)}
                    className="px-3 py-1.5 text-xs text-[#78716C] hover:text-[#1C1917] cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#9E6E49] rounded-full hover:bg-[#8B5E3C] transition-colors cursor-pointer shadow-xs"
                  >
                    Valider ma réponse
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
