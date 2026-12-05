import React, { useState } from 'react';
import {
  Compass,
  Palette,
  Layout,
  Layers,
  Sparkles,
  Smartphone,
  Eye,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  MousePointer,
  Clock,
  ShieldAlert
} from 'lucide-react';

export const UxUiDesignGuide: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'principles' | 'flows' | 'system' | 'wireframe' | 'antipatterns'>('principles');

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Guide Header */}
      <div className="pb-6 mb-8 border-b border-[#E8E2D9]">
        <div className="flex items-center gap-2 text-xs text-[#78716C] mb-1 font-mono uppercase">
          <span>SPÉCIFICATIONS D’ARCHITECTURE PRODUIT</span>
          <span>·</span>
          <span>UX & UI DESIGN SYSTEM</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif-cormorant font-normal text-[#1C1917]">
          Guide de Conception UX/UI pour Invitations Digitales
        </h2>
        <p className="text-xs sm:text-sm text-[#57534E] mt-2 max-w-3xl leading-relaxed">
          Ce référentiel détaille l’ensemble des principes d’ergonomie, la cartographie des flux d’utilisateurs, la grille typographique et la grammaire visuelle nécessaires pour concevoir une plateforme d’invitations numériques d’exception.
        </p>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-1 p-1 bg-[#F5EFE6] rounded-lg mb-8 overflow-x-auto">
        {[
          { id: 'principles', label: '1. Principes & Émotion', icon: Compass },
          { id: 'flows', label: '2. Parcours Utilisateurs (Flows)', icon: Layout },
          { id: 'system', label: '3. Système UI & Design Tokens', icon: Palette },
          { id: 'wireframe', label: '4. Anatomie du Wireframe', icon: Smartphone },
          { id: 'antipatterns', label: '5. Pièges & Anti-Patterns', icon: ShieldAlert }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id as typeof activeSection)}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeSection === tab.id
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              <Icon size={14} className={activeSection === tab.id ? 'text-[#B38728]' : ''} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SECTION 1: Principes & Émotion */}
      {activeSection === 'principles' && (
        <div className="space-y-8 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-[#E8E2D9] space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#E8E2D9] flex items-center justify-center text-[#B38728]">
                <Sparkles size={18} />
              </div>
              <h3 className="text-lg font-serif-cormorant font-semibold text-[#1C1917]">
                L’Émotion du Décachetage
              </h3>
              <p className="text-xs text-[#57534E] leading-relaxed">
                Le papier transmettait le luxe par le toucher. Sur écran, cette sensation est reconstituée par la physique tactile : le sceau de cire 3D cliquable qui se brise, le rabat de l’enveloppe qui s’ouvre et la carte qui s’élève en révélant ses dorures.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#E8E2D9] space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#E8E2D9] flex items-center justify-center text-[#B38728]">
                <Clock size={18} />
              </div>
              <h3 className="text-lg font-serif-cormorant font-semibold text-[#1C1917]">
                La Règle des 15 Secondes (RSVP)
              </h3>
              <p className="text-xs text-[#57534E] leading-relaxed">
                La friction est l’ennemie numéro un du taux de réponse. L’invité ne doit jamais être obligé de créer un compte ou de mémoriser un mot de passe. Le formulaire RSVP doit être complété en moins de 15 secondes sur smartphone.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#E8E2D9] space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#E8E2D9] flex items-center justify-center text-[#B38728]">
                <Smartphone size={18} />
              </div>
              <h3 className="text-lg font-serif-cormorant font-semibold text-[#1C1917]">
                Ergonomie Thumb-Zone Mobile
              </h3>
              <p className="text-xs text-[#57534E] leading-relaxed">
                92% des invitations digitales sont ouvertes depuis un lien WhatsApp, iMessage ou SMS. Tout l’affichage est verticalisé (aspect 9:16 ou ratio carte portrait) avec les boutons d’action principaux situés dans la zone naturelle d’atteinte du pouce.
              </p>
            </div>
          </div>

          {/* Quantitative comparisons */}
          <div className="bg-[#FAF8F5] p-6 rounded-xl border border-[#E8E2D9]">
            <h4 className="text-sm font-semibold text-[#1C1917] mb-4">
              Papeterie Traditionnelle vs. Invitation Digitale Haut de Gamme
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-3 bg-white rounded-lg border border-[#E8E2D9]">
                <span className="text-[#78716C] block">Délai moyen de réponse</span>
                <strong className="text-[#1C1917] text-sm block mt-1">21 jours (courrier) vs 48h (digital)</strong>
              </div>
              <div className="p-3 bg-white rounded-lg border border-[#E8E2D9]">
                <span className="text-[#78716C] block">Mise à jour d’horaire / imprévu</span>
                <strong className="text-[#1C1917] text-sm block mt-1">Impossible vs En direct en 1 clic</strong>
              </div>
              <div className="p-3 bg-white rounded-lg border border-[#E8E2D9]">
                <span className="text-[#78716C] block">Gestion des régimes traiteur</span>
                <strong className="text-[#1C1917] text-sm block mt-1">Notes manuelles vs Export automatique</strong>
              </div>
              <div className="p-3 bg-white rounded-lg border border-[#E8E2D9]">
                <span className="text-[#78716C] block">Empreinte carbone & logistique</span>
                <strong className="text-[#1C1917] text-sm block mt-1">Colis & timbres vs Zéro déchet</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: Parcours Utilisateurs */}
      {activeSection === 'flows' && (
        <div className="space-y-8 animate-fade-in">
          {/* Guest Journey */}
          <div className="bg-white p-6 rounded-xl border border-[#E8E2D9] space-y-4">
            <div className="flex items-center justify-between border-b border-[#F2ECE4] pb-3">
              <div>
                <h3 className="text-lg font-serif-cormorant font-semibold text-[#1C1917]">
                  Parcours Invité (The Guest Journey)
                </h3>
                <p className="text-xs text-[#78716C]">
                  Flux linéaire sans friction de la réception jusqu’au grand jour.
                </p>
              </div>
              <span className="text-xs font-mono text-[#B38728] font-medium">Conversion Cible : &gt; 80%</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2 text-xs">
              <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E8E2D9] flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[#B38728] font-bold text-xs block mb-1">01. RÉCEPTION</span>
                  <div className="font-semibold text-[#1C1917] mb-1">Lien Privé</div>
                  <p className="text-[#78716C] text-[11px] leading-snug">
                    Message élégant sur WhatsApp, SMS ou e-mail avec aperçu OpenGraph personnalisé.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E8E2D9] flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[#B38728] font-bold text-xs block mb-1">02. DÉCACHETAGE</span>
                  <div className="font-semibold text-[#1C1917] mb-1">Expérience Tactile</div>
                  <p className="text-[#78716C] text-[11px] leading-snug">
                    Tap sur le sceau de cire 3D, animation du rabat et glissement de la carte avec dorures.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E8E2D9] flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[#B38728] font-bold text-xs block mb-1">03. IMMERSION</span>
                  <div className="font-semibold text-[#1C1917] mb-1">Détails de l’Événement</div>
                  <p className="text-[#78716C] text-[11px] leading-snug">
                    Compte à rebours, itinéraire Google Maps en 1 tap, dress code et musique d’ambiance.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E8E2D9] flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[#B38728] font-bold text-xs block mb-1">04. RSVP INSTANTANÉ</span>
                  <div className="font-semibold text-[#1C1917] mb-1">Formulaire Express</div>
                  <p className="text-[#78716C] text-[11px] leading-snug">
                    Présence Oui/Non, nombre de personnes, choix du régime traiteur et mot d’affection.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E8E2D9] flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[#B38728] font-bold text-xs block mb-1">05. CONFIRMATION</span>
                  <div className="font-semibold text-[#1C1917] mb-1">Pass & Synchronisation</div>
                  <p className="text-[#78716C] text-[11px] leading-snug">
                    Confettis, QR Pass d’accès à l’entrée et ajout en 1 clic dans Apple iCal / Google Agenda.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Host Journey */}
          <div className="bg-white p-6 rounded-xl border border-[#E8E2D9] space-y-4">
            <div className="flex items-center justify-between border-b border-[#F2ECE4] pb-3">
              <div>
                <h3 className="text-lg font-serif-cormorant font-semibold text-[#1C1917]">
                  Parcours Hôte & Organisateur (The Host Journey)
                </h3>
                <p className="text-xs text-[#78716C]">
                  Création, personnalisation en temps réel et pilotage des convives.
                </p>
              </div>
              <span className="text-xs font-mono text-[#57534E]">Temps moyen de création : &lt; 5 min</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-2 text-xs">
              <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E8E2D9]">
                <span className="font-mono text-[#1C1917] font-bold text-xs block mb-1">ÉTAPE 1 : SÉLECTION</span>
                <div className="font-semibold text-[#1C1917] mb-1">Choix du Modèle</div>
                <p className="text-[#78716C] text-[11px]">
                  Filtre par tonalité : Mariage royal, Black-tie moderne, Bohème chic ou Célébration intime.
                </p>
              </div>

              <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E8E2D9]">
                <span className="font-mono text-[#1C1917] font-bold text-xs block mb-1">ÉTAPE 2 : ÉDITEUR WYSIWYG</span>
                <div className="font-semibold text-[#1C1917] mb-1">Dorures & Typographies</div>
                <p className="text-[#78716C] text-[11px]">
                  Personnalisation des finitions foil (Or, Rose, Argent), des polices et des modules optionnels.
                </p>
              </div>

              <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E8E2D9]">
                <span className="font-mono text-[#1C1917] font-bold text-xs block mb-1">ÉTAPE 3 : DIFFUSION</span>
                <div className="font-semibold text-[#1C1917] mb-1">Génération des Liens</div>
                <p className="text-[#78716C] text-[11px]">
                  Lien unique ou liens personnalisés nominatifs, intégration WhatsApp et QR code d’impression.
                </p>
              </div>

              <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E8E2D9]">
                <span className="font-mono text-[#1C1917] font-bold text-xs block mb-1">ÉTAPE 4 : DASHBOARD</span>
                <div className="font-semibold text-[#1C1917] mb-1">Pilotage des Réponses</div>
                <p className="text-[#78716C] text-[11px]">
                  Dénombrement traiteur par régime, relance des invités en retard et export CSV pour prestataires.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: Système UI & Design Tokens */}
      {activeSection === 'system' && (
        <div className="space-y-8 animate-fade-in">
          {/* Color 60-30-10 */}
          <div className="bg-white p-6 rounded-xl border border-[#E8E2D9] space-y-4">
            <h3 className="text-lg font-serif-cormorant font-semibold text-[#1C1917]">
              Distribution Chromatique 60-30-10
            </h3>
            <p className="text-xs text-[#57534E]">
              Une hiérarchie visuelle stricte inspirée de la haute joaillerie et de la papeterie d’art pour éviter le piège du kitsch numérique.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-lg border border-[#E8E2D9] bg-[#FAF8F5]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#1C1917]">60% Toile Neutre</span>
                  <span className="text-[10px] font-mono text-[#78716C]">#FAF8F5 / #FAF9F6</span>
                </div>
                <div className="h-10 rounded bg-[#FAF8F5] border border-[#E8E2D9] mb-2" />
                <p className="text-[11px] text-[#78716C] leading-snug">
                  Fond lin naturel ou blanc chaud soyeux apportant sérénité et respiration optique.
                </p>
              </div>

              <div className="p-4 rounded-lg border border-[#E8E2D9] bg-[#F5EFE6]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#1C1917]">30% Surfaces & Typo</span>
                  <span className="text-[10px] font-mono text-[#78716C]">#1C1917 / #E8E2D9</span>
                </div>
                <div className="h-10 rounded bg-[#1C1917] mb-2" />
                <p className="text-[11px] text-[#78716C] leading-snug">
                  Noir minéral pour les textes majeurs et bordures fines pour découper les blocs de contenu.
                </p>
              </div>

              <div className="p-4 rounded-lg border border-[#E8E2D9] bg-[#FDFBF7]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#1C1917]">10% Accents Dorure</span>
                  <span className="text-[10px] font-mono text-[#B38728]">#B38728 / #C5A059</span>
                </div>
                <div className="h-10 rounded gold-gradient-bg mb-2" />
                <p className="text-[11px] text-[#78716C] leading-snug">
                  Dorure à chaud métallique réservée strictement aux titres majeurs, au sceau et aux CTAs critiques.
                </p>
              </div>
            </div>
          </div>

          {/* Typography System (The 2+1 Rule) */}
          <div className="bg-white p-6 rounded-xl border border-[#E8E2D9] space-y-4">
            <h3 className="text-lg font-serif-cormorant font-semibold text-[#1C1917]">
              Système Typographique (Règle 2+1)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="border border-[#E8E2D9] p-4 rounded-lg">
                <span className="text-[10px] uppercase font-mono text-[#78716C] block mb-1">
                  1. Display / Titrage Roman
                </span>
                <div className="font-serif-cormorant text-2xl font-bold text-[#1C1917] mb-2">
                  Cormorant Garamond
                </div>
                <p className="text-xs text-[#57534E]">
                  Utilisé pour les prénoms des mariés, les intitulés de gala et les citations. Inspire la noblesse classique et l’élégance intemporelle.
                </p>
              </div>

              <div className="border border-[#E8E2D9] p-4 rounded-lg">
                <span className="text-[10px] uppercase font-mono text-[#78716C] block mb-1">
                  2. Corps de Texte / Lisibilité
                </span>
                <div className="font-sans-body text-lg font-semibold text-[#1C1917] mb-2">
                  Plus Jakarta Sans
                </div>
                <p className="text-xs text-[#57534E]">
                  Utilisé pour les adresses, les paragraphes d’explication, les labels de boutons et les formulaires. Garanti sans fatigue oculaire sur mobile.
                </p>
              </div>

              <div className="border border-[#E8E2D9] p-4 rounded-lg">
                <span className="text-[10px] uppercase font-mono text-[#78716C] block mb-1">
                  +1. Données & Horaires
                </span>
                <div className="font-mono text-base font-semibold text-[#1C1917] mb-2">
                  Tabular-Nums & Monospace
                </div>
                <p className="text-xs text-[#57534E]">
                  Strictement réservé au compte à rebours, aux heures de passage du programme et aux tables d’invités pour un alignement parfait.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 4: Anatomie du Wireframe */}
      {activeSection === 'wireframe' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white p-6 rounded-xl border border-[#E8E2D9]">
            <h3 className="text-lg font-serif-cormorant font-semibold text-[#1C1917] mb-1">
              Anatomie Structurelle d’une Invitation Numérique Parfaite
            </h3>
            <p className="text-xs text-[#57534E] mb-6">
              Découpage hiérarchique optimal pour maximiser l’émotion et le taux de confirmation.
            </p>

            <div className="max-w-md mx-auto bg-[#FAF8F5] p-5 rounded-2xl border-2 border-dashed border-[#D5CCC0] space-y-3 font-mono text-[11px] text-[#44403C]">
              <div className="p-3 bg-white rounded-lg border border-[#E8E2D9] text-center shadow-xs">
                <span className="text-[#B38728] font-bold">ZÔNE 1 : EN-TÊTE ÉDITORIAL</span>
                <div className="text-[10px] text-[#78716C] mt-0.5">Monogramme royal & sous-titre de l’événement</div>
              </div>

              <div className="p-4 bg-white rounded-lg border border-[#E8E2D9] text-center shadow-xs">
                <span className="text-[#B38728] font-bold text-xs">ZÔNE 2 : TITRE EN DORURE FOIL</span>
                <div className="text-[10px] text-[#78716C] mt-0.5">Noms des célébrants (Cormorant Garamond 36px)</div>
              </div>

              <div className="p-3 bg-white rounded-lg border border-[#E8E2D9] text-center shadow-xs">
                <span className="text-[#B38728] font-bold">ZÔNE 3 : VISUEL OU AQUARELLE DU LIEU</span>
                <div className="text-[10px] text-[#78716C] mt-0.5">Photo cinématique ou illustration du domaine (16:9)</div>
              </div>

              <div className="p-3 bg-white rounded-lg border border-[#E8E2D9] text-center shadow-xs">
                <span className="text-[#B38728] font-bold">ZÔNE 4 : COMPTE À REBOURS EN DIRECT</span>
                <div className="text-[10px] text-[#78716C] mt-0.5">Jours, heures, minutes et secondes (Tabular nums)</div>
              </div>

              <div className="p-3 bg-white rounded-lg border border-[#E8E2D9] text-center shadow-xs">
                <span className="text-[#B38728] font-bold">ZÔNE 5 : LOGISTIQUE & GPS</span>
                <div className="text-[10px] text-[#78716C] mt-0.5">Date, heure et lien direct Google Maps / Waze</div>
              </div>

              <div className="p-3 bg-white rounded-lg border border-[#E8E2D9] text-center shadow-xs">
                <span className="text-[#B38728] font-bold">ZÔNE 6 : CHRONOLOGIE DU PROGRAMME</span>
                <div className="text-[10px] text-[#78716C] mt-0.5">Timeline des temps forts (Cérémonie, Cocktail, Dîner)</div>
              </div>

              <div className="p-4 bg-[#1C1917] text-white rounded-lg text-center shadow-md">
                <span className="text-[#E5D7B7] font-bold">ZÔNE 7 : CTA PRINCIPAL (RSVP EXPRESS)</span>
                <div className="text-[10px] text-neutral-300 mt-0.5">Bouton large pleine largeur · 1 tap</div>
              </div>

              <div className="p-3 bg-white rounded-lg border border-[#E8E2D9] text-center shadow-xs">
                <span className="text-[#B38728] font-bold">ZÔNE 8 : UTILITAIRES CONVIVES</span>
                <div className="text-[10px] text-[#78716C] mt-0.5">Ajout au calendrier .ics, pass QR code, dress code</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 5: Anti-Patterns */}
      {activeSection === 'antipatterns' && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-red-200 space-y-4">
              <div className="flex items-center gap-2 text-red-600 font-semibold text-sm">
                <AlertTriangle size={18} />
                <span>Ce qu’il faut Absolument Éviter (Anti-Patterns)</span>
              </div>
              <ul className="space-y-3 text-xs text-[#57534E]">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span><strong>Obligation de créer un compte :</strong> Ne forcez jamais l’invité à renseigner un mot de passe pour répondre. Cela fait chuter le taux de réponse de 60%.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span><strong>Formulaire à rallonge :</strong> Demander plus de 3 ou 4 questions fait abandonner la démarche. Limitez-vous au nom, présence, régime et mot doux.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span><strong>Lenteur au chargement (&gt; 2s) :</strong> Les invités ouvrent souvent le lien sur smartphone avec une connexion mobile variable. Les assets doivent être ultra-légers.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span><strong>Musique en lecture automatique sans consentement :</strong> Ne lancez jamais de bande son à plein volume sans interaction explicite de l’utilisateur.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl border border-emerald-200 space-y-4">
              <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                <CheckCircle size={18} />
                <span>Les Bonnes Pratiques d’Excellence</span>
              </div>
              <ul className="space-y-3 text-xs text-[#57534E]">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span><strong>Lien magique pré-rempli :</strong> Quand c’est possible, le lien privé contient l’identifiant de l’invité pour qu’il n’ait même pas à taper son nom.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span><strong>Feedback immédiat :</strong> Pluie de confettis dorés et confirmation visuelle claire dès que le formulaire RSVP est validé.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span><strong>Export de calendrier .ics :</strong> Permet d’intégrer directement la date et l’adresse dans l’agenda du téléphone avec alerte de rappel.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span><strong>Accessibilité WCAG :</strong> Contraste suffisant entre les dorures et le papier pour rester lisible même en plein soleil.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
