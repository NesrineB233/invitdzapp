import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, ArrowRight } from 'lucide-react';
import { InvitationData } from '../types/invitation';
import { ResilientImage } from './ResilientImage';

interface TemplateGalleryProps {
  invitations: InvitationData[];
  selectedCategory?: string;
  onSelectInvitation: (invitation: InvitationData) => void;
  onCustomizeInvitation: (invitation: InvitationData) => void;
  onViewAll?: () => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  all: 'Toutes les collections',
  wedding: 'Mariages d’exception',
  housewarming: 'Crémaillères & Maisons',
  shower: 'Baby & Bridal Showers',
  birth: 'Naissances & Showers',
  birthday: 'Anniversaires & Galas',
  engagement: 'Fiançailles',
  traditional: 'Célébrations Traditionnelles',
  graduation: 'Graduation & Succès',
  ramadan: 'Ramadan & Fêtes'
};

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({
  invitations,
  selectedCategory = 'all',
  onSelectInvitation,
  onCustomizeInvitation,
  onViewAll
}) => {
  const [favorites, setFavorites] = useState<Record<string, boolean>>({
    'tradition-algerienne': true,
    'alicia-mario': true,
    'maison-lumiere': true,
    'douceur-botanique': true
  });

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filtered = invitations.filter((inv) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'shower') {
      return inv.category === 'shower' || inv.category === 'birth';
    }
    return inv.category === selectedCategory;
  });

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#877A6E] block mb-1">
            {CATEGORY_LABELS[selectedCategory] || 'CATALOGUE'} · {filtered.length}{' '}
            {filtered.length > 1 ? 'MODÈLES' : 'MODÈLE'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif-cormorant font-normal text-[#221C17]">
            Modèles d’invitations interactives
          </h2>
        </div>

        {onViewAll && selectedCategory !== 'all' && (
          <button
            onClick={onViewAll}
            className="text-xs font-medium text-[#7A5638] hover:text-[#221C17] transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto group"
          >
            <span>Voir toute la collection ({invitations.length})</span>
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </button>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((inv, idx) => {
          const isFav = favorites[inv.id];
          const metaLine = (inv.features && inv.features.length > 0
            ? inv.features.slice(0, 3)
            : ['5 pages', 'RSVP', '3D']
          ).join(' · ');

          return (
            <motion.article
              key={inv.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.28) }}
              className="bg-white rounded-2xl border border-[#EAE2D7] overflow-hidden flex flex-col hover:border-[#CFC3B4] hover:shadow-md transition-all group"
            >
              {/* Image Preview */}
              <div
                onClick={() => onSelectInvitation(inv)}
                className="relative aspect-[4/3] bg-[#F5EFE6] overflow-hidden cursor-pointer"
              >
                <ResilientImage
                  src={inv.imageUrl}
                  alt={inv.title}
                  fallbackLabel={inv.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <button
                  onClick={(e) => toggleFavorite(inv.id, e)}
                  className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer shadow-xs ${
                    isFav
                      ? 'bg-white text-red-500'
                      : 'bg-white/85 text-[#877A6E] hover:text-red-500'
                  }`}
                  title="Ajouter aux favoris"
                  aria-label="Ajouter aux favoris"
                >
                  <Heart size={15} fill={isFav ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Card Body (Zero-pill unboxed metadata) */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#9E6E49] block mb-1.5">
                    {inv.categoryTag || 'Élégant'}
                  </span>

                  <h3 className="text-xl font-serif-cormorant font-semibold text-[#221C17] leading-snug">
                    {inv.title}
                  </h3>

                  <p className="text-xs text-[#786D61] mt-1 line-clamp-1">
                    {inv.subtitle}
                  </p>

                  <div className="mt-3 pt-3 border-t border-[#F3ECE2] text-[11px] text-[#6E6358] font-medium">
                    {metaLine}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-1 flex items-center gap-2">
                  <button
                    onClick={() => onSelectInvitation(inv)}
                    className="flex-1 py-2.5 px-3 rounded-full border border-[#D4C8B8] text-xs font-medium text-[#3A3028] hover:bg-[#FAF8F5] transition-colors text-center cursor-pointer whitespace-nowrap"
                  >
                    Voir la démo
                  </button>
                  <button
                    onClick={() => onCustomizeInvitation(inv)}
                    className="flex-1 py-2.5 px-3 rounded-full bg-[#9E6E49] hover:bg-[#835837] text-white text-xs font-medium transition-colors text-center cursor-pointer whitespace-nowrap"
                  >
                    Personnaliser
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
