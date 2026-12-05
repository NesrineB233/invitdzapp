import React from 'react';
import { motion } from 'motion/react';
import {
  Cake,
  Heart,
  GraduationCap,
  Moon,
  Sparkles,
  ArrowRight,
  Home,
  Baby
} from 'lucide-react';

interface CategorySelectorProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onViewAll: () => void;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategory,
  onSelectCategory,
  onViewAll
}) => {
  const categories = [
    {
      id: 'wedding',
      name: 'Mariage',
      icon: () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
          <circle cx="9.5" cy="12" r="5.5" />
          <circle cx="14.5" cy="12" r="5.5" />
        </svg>
      )
    },
    {
      id: 'housewarming',
      name: 'Crémaillère',
      icon: () => <Home size={20} className="stroke-[1.5]" />
    },
    {
      id: 'shower',
      name: 'Shower & Bébé',
      icon: () => <Baby size={20} className="stroke-[1.5]" />
    },
    {
      id: 'birthday',
      name: 'Anniversaire',
      icon: () => <Cake size={20} className="stroke-[1.5]" />
    },
    {
      id: 'engagement',
      name: 'Fiançailles',
      icon: () => <Heart size={20} className="stroke-[1.5]" />
    },
    {
      id: 'traditional',
      name: 'Traditionnel',
      icon: () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
          <path d="M12 2 L15 8 L22 8 L17 13 L19 20 L12 16 L5 20 L7 13 L2 8 L9 8 Z" />
        </svg>
      )
    },
    {
      id: 'graduation',
      name: 'Graduation',
      icon: () => <GraduationCap size={20} className="stroke-[1.5]" />
    },
    {
      id: 'ramadan',
      name: 'Ramadan & Fêtes',
      icon: () => (
        <div className="relative flex items-center justify-center">
          <Moon size={20} className="stroke-[1.5]" />
          <Sparkles size={8} className="absolute -top-1 -right-1 text-[#C5A059]" />
        </div>
      )
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 border-t border-[#EAE2D7] relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#877A6E] block mb-1">
            COLLECTIONS SUR MESURE
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif-cormorant font-normal text-[#221C17]">
            Choisissez votre occasion
          </h2>
        </div>

        <button
          onClick={onViewAll}
          className="text-xs font-medium text-[#7A5638] hover:text-[#221C17] transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto group"
        >
          <span>Tout afficher</span>
          <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Responsive 8-Category Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {categories.map((cat, idx) => {
          const isSelected = selectedCategory === cat.id;
          const IconComponent = cat.icon;
          return (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              onClick={() => onSelectCategory(isSelected ? 'all' : cat.id)}
              className={`p-4 rounded-xl border flex flex-col items-center justify-center text-center gap-2.5 transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#9E6E49] bg-[#F5EFE6] text-[#221C17] shadow-xs'
                  : 'border-[#EAE2D7] bg-white hover:border-[#CFC3B4] hover:bg-[#FAF8F5] text-[#5E5349]'
              }`}
            >
              <div className={isSelected ? 'text-[#9E6E49]' : 'text-[#877A6E]'}>
                <IconComponent />
              </div>
              <span className="text-xs font-medium leading-tight">
                {cat.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};
