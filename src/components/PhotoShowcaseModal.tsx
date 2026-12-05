import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { LOCAL_IMAGES } from '../assets/images';
import { ResilientImage } from './ResilientImage';

interface PhotoShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PhotoShowcaseModal: React.FC<PhotoShowcaseModalProps> = ({ isOpen, onClose }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  if (!isOpen) return null;

  const photos = [
    {
      title: 'Mise en situation sur Laptop & Smartphone',
      subtitle: 'Aperçu de la plateforme InvitaDZ dans un studio d’architecte avec le sceau doré et la carte 3D',
      src: LOCAL_IMAGES.laptopShowcase,
      tag: 'Mise en situation'
    },
    {
      title: 'Expérience Mobile entre les Mains de l’Invité',
      subtitle: 'Décachetage tactile de l’enveloppe et révélation de la dorure à chaud sur smartphone',
      src: LOCAL_IMAGES.mobileHands,
      tag: 'Expérience Mobile'
    },
    {
      title: 'Maison Lumière · Crémaillère Moderne',
      subtitle: 'Carton architectural crème et terracotta avec clé dorée et feuillage d’olivier',
      src: LOCAL_IMAGES.housewarmingModernCard,
      tag: 'Crémaillère'
    },
    {
      title: 'Douceur Botanique · Baby & Bridal Shower',
      subtitle: 'Papier coton rose poudré, fleurs séchées et calligraphie dorée délicate',
      src: LOCAL_IMAGES.showerFloralCard,
      tag: 'Shower & Naissance'
    },
    {
      title: 'Suite Alicia & Mario · Moderne & Chic',
      subtitle: 'Format smartphone haute fidélité avec calligraphie dorée et dorures royales',
      src: LOCAL_IMAGES.aliciaMarioCard,
      tag: 'Mariage Moderne'
    },
    {
      title: 'Tradition Algérienne · Or Vert & Henné',
      subtitle: 'Motifs arabesques mauresques, broderies dorées et pompon de soie émeraude',
      src: LOCAL_IMAGES.traditionAlgerienneCard,
      tag: 'Cérémonie Traditionnelle'
    },
    {
      title: 'Classic Elegance · Dentelle & Or Chaud',
      subtitle: 'Papier texturé artisanal avec dorure à chaud et branches d’olivier',
      src: LOCAL_IMAGES.classicEleganceCard,
      tag: 'Mariage Classique'
    },
    {
      title: 'Villa Ardenna · Lac de Côme',
      subtitle: 'Invitation méditerranéenne sur papier fait main au bord de l’eau',
      src: LOCAL_IMAGES.villaComoCard,
      tag: 'Destination'
    },
    {
      title: 'Isabella · Twenty-Five & Cube 3D',
      subtitle: 'Cube interactif 6 faces, dorure chaleureuse et atmosphère festive',
      src: LOCAL_IMAGES.birthdayGoldenCard,
      tag: 'Anniversaire'
    },
    {
      title: 'Rose Velvet · Romantique & Velours Poudré',
      subtitle: 'Enveloppe blush poudrée fermée d’un sceau de cire antique et boutons de roses',
      src: LOCAL_IMAGES.roseVelvetCard,
      tag: 'Fiançailles'
    },
    {
      title: 'Célébration Royale · Velours Émeraude',
      subtitle: 'Cadre doré sur carton émeraude profond avec sceau d’or antique',
      src: LOCAL_IMAGES.royalCelebrationCard,
      tag: 'Réception Royale'
    },
    {
      title: 'Suite Botanique & Célébration Jardin',
      subtitle: 'Feuillage délicat et typographie contemporaine pour réceptions en plein air',
      src: LOCAL_IMAGES.botanicalCard,
      tag: 'Garden Party'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 overflow-y-auto">
      <div className="w-full max-w-5xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#EAE2D7] my-6 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#EAE2D7]">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#9E6E49]">
              <span>GALERIE VISUELLE DU STUDIO</span>
              <span>·</span>
              <span>HAUTE PAPETERIE DIGITALE</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif-cormorant font-semibold text-[#221C17] mt-1">
              Captures & Suites Haute Définition
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[#F5EFE6] hover:bg-[#EAE2D7] flex items-center justify-center text-[#5E5349] transition-colors cursor-pointer"
            aria-label="Fermer la galerie"
          >
            <X size={18} />
          </button>
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedPhoto(photo.src)}
              className="group bg-[#FAF8F5] rounded-2xl border border-[#EAE2D7] overflow-hidden hover:shadow-md transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#EFE8DF]">
                <ResilientImage
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/95 flex items-center justify-center text-[#221C17] shadow-md">
                    <ZoomIn size={18} />
                  </div>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#9E6E49] block mb-1">
                    {photo.tag}
                  </span>
                  <h4 className="font-serif-cormorant text-lg font-semibold text-[#221C17] leading-snug">
                    {photo.title}
                  </h4>
                  <p className="text-xs text-[#78716C] mt-1 line-clamp-2">
                    {photo.subtitle}
                  </p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-[#EAE2D7] flex items-center justify-between text-[11px] text-[#9E6E49] font-medium">
                  <span>Agrandir l’aperçu</span>
                  <span>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedPhoto && (
          <div
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-60 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4 cursor-pointer"
          >
            <div className="relative max-w-4xl max-h-[90vh]">
              <ResilientImage
                src={selectedPhoto}
                alt="Agrandissement haute définition"
                className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl border border-white/20"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPhoto(null);
                }}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
                aria-label="Fermer l’image"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
