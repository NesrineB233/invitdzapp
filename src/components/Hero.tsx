import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Check } from 'lucide-react';
import { LOCAL_IMAGES } from '../assets/images';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onExploreModels: () => void;
  onCreateInvitation: () => void;
  onOpenLiveCard: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreModels,
  onCreateInvitation,
  onOpenLiveCard
}) => {
  return (
    <section className="relative pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden bg-[#FAF8F5]">
      {/* Subtle Architectural Light Wash */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_15%_15%,rgba(197,160,89,0.08),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(158,110,73,0.07),transparent_45%)]" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Editorial Typography & Direct CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-[11px] uppercase tracking-[0.22em] font-mono text-[#877A6E]">
              Atelier Digital · Mariages, Crémaillères & Célébrations
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-serif-cormorant font-normal text-[#221C17] leading-[1.08] tracking-tight text-balance">
              Des invitations digitales
              <span className="font-script text-[#9E6E49] text-5xl sm:text-6xl lg:text-[70px] block my-1 font-normal">
                façonnées comme de la haute papeterie
              </span>
            </h1>

            <p className="text-base text-[#5E5349] leading-relaxed max-w-xl">
              Enveloppe interactive à cachet de cire, carte double-face 3D, musique sur mesure et gestion RSVP avec pass QR — prêt en quelques minutes.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-1 flex flex-wrap items-center gap-3.5">
              <button
                onClick={onExploreModels}
                className="px-6 py-3.5 rounded-full bg-[#9E6E49] hover:bg-[#835837] text-white text-xs font-semibold transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <span>Explorer la collection</span>
                <ArrowRight size={14} />
              </button>

              <button
                onClick={onCreateInvitation}
                className="px-6 py-3.5 rounded-full border border-[#D4C8B8] bg-white/70 hover:bg-white text-[#221C17] text-xs font-semibold transition-colors cursor-pointer"
              >
                Ouvrir le studio créatif
              </button>
            </div>

            {/* Unboxed Architectural Proof Strip */}
            <div className="pt-7 border-t border-[#EAE2D7] grid grid-cols-3 gap-4">
              <div>
                <div className="font-serif-cormorant text-2xl font-semibold text-[#221C17] tabular-nums">
                  16+
                </div>
                <div className="text-[11px] text-[#877A6E] mt-0.5">
                  Suites interactives 3D
                </div>
              </div>
              <div>
                <div className="font-serif-cormorant text-2xl font-semibold text-[#221C17] tabular-nums">
                  100%
                </div>
                <div className="text-[11px] text-[#877A6E] mt-0.5">
                  Responsive & WhatsApp
                </div>
              </div>
              <div>
                <div className="font-serif-cormorant text-2xl font-semibold text-[#221C17] flex items-center gap-1">
                  <span>RSVP</span>
                  <Check size={14} className="text-[#9E6E49]" />
                </div>
                <div className="text-[11px] text-[#877A6E] mt-0.5">
                  Pass QR & suivi traiteur
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Stage Card Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-lg">
              <div
                onClick={onOpenLiveCard}
                className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl border border-[#E6DDD0] bg-[#EFE8DF] cursor-pointer group"
              >
                <ResilientImage
                  src={LOCAL_IMAGES.heroDigitalInvitation}
                  alt="Invitation digitale InvitaDZ avec enveloppe texturée et sceau de cire doré"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />

                {/* Clean Dark Gradient Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/75 via-black/35 to-transparent flex items-end justify-between gap-4 text-white">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5DF98] block">
                      APERÇU EN DIRECT
                    </span>
                    <span className="font-serif-cormorant text-xl font-semibold block mt-0.5">
                      Suite Alicia & Mario · Sceau 3D
                    </span>
                    <span className="text-[11px] text-white/80 block mt-0.5">
                      Touchez pour briser le cachet de cire & tester le RSVP
                    </span>
                  </div>

                  <span className="shrink-0 px-3.5 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/35 text-[11px] font-semibold flex items-center gap-1.5 group-hover:bg-[#9E6E49] group-hover:border-[#9E6E49] transition-colors">
                    <Sparkles size={12} className="text-[#F7E29C]" />
                    <span>Ouvrir</span>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
