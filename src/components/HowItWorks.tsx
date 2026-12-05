import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, Edit3, Eye, Share2 } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '01',
      icon: Smartphone,
      title: 'Choisissez un modèle',
      desc: 'Mariage, crémaillère, shower ou anniversaire : sélectionnez la suite idéale.'
    },
    {
      num: '02',
      icon: Edit3,
      title: 'Personnalisez',
      desc: 'Textes, dorure, couleurs, programme horaire et musique d’accueil.'
    },
    {
      num: '03',
      icon: Eye,
      title: 'Aperçu en direct',
      desc: 'Testez le sceau de cire, la carte 3D et le formulaire RSVP instantanément.'
    },
    {
      num: '04',
      icon: Share2,
      title: 'Partagez & suivez',
      desc: 'Envoyez par WhatsApp ou e-mail et suivez les confirmations en temps réel.'
    }
  ];

  return (
    <section className="bg-[#F5EFE6] py-16 lg:py-20 border-t border-[#EAE2D7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#877A6E] block mb-1">
              LE PROCESSUS CRÉATIF
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-cormorant font-normal text-[#221C17]">
              Votre invitation prête en 4 étapes simples
            </h2>
          </div>

          <p className="font-script text-2xl text-[#8C6D53]">
            Élégant, fluide et instantané
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="bg-white rounded-2xl p-6 border border-[#EAE2D7] flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#FAF8F5] border border-[#EAE2D7] flex items-center justify-center text-[#9E6E49]">
                    <Icon size={20} className="stroke-[1.5]" />
                  </div>
                  <span className="font-mono text-xs text-[#9E6E49] font-semibold tabular-nums">
                    {step.num}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-serif-cormorant font-semibold text-[#221C17] mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#5E5349] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
