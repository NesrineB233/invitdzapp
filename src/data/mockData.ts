import { InvitationData, GuestResponse } from '../types/invitation';
import { LOCAL_IMAGES } from '../assets/images';

export const INITIAL_INVITATIONS: InvitationData[] = [
  // 1. Alicia & Mario (Featured Hero)
  {
    id: 'alicia-mario',
    title: 'Alicia & Mario',
    subtitle: 'Mariage Civil & Soirée Dansante',
    hosts: 'Alicia & Mario',
    category: 'wedding',
    categoryTag: 'Moderne',
    date: '2026-10-10',
    time: '17:00',
    venueName: 'Palais des Congrès',
    venueAddress: 'Boulevard de la Corniche',
    venueCity: 'Alger, Algérie',
    message: 'Deux âmes, un seul cœur. Nous serons comblés de vous avoir auprès de nous pour sceller notre amour et danser jusqu’au bout de la nuit.',
    dressCode: 'Black Tie & Robes de Gala',
    dressCodeColors: ['#0A0A0A', '#D4AF37', '#F5EFE6', '#B08D57'],
    foilFinish: 'gold',
    fontPairing: 'didot',
    envelopeColor: '#F5EFE6',
    sealColor: '#A3704C',
    sealMonogram: 'A & M',
    imageUrl: LOCAL_IMAGES.aliciaMarioCard,
    pageCount: 5,
    features: ['5 pages', 'RSVP', 'Compte à rebours'],
    isFavorite: true,
    themePreset: 'champagne',
    hasCardFlip: true,
    hasFallingPetals: true,
    schedule: [
      { time: '17:00', title: 'Arrivée des Invités & Photocall', location: 'Hall d’Honneur', description: 'Tapis rouge et accueil rafraîchissant' },
      { time: '18:30', title: 'Célébration des Vœux', location: 'Grand Amphithéâtre', description: 'Échange des anneaux et discours' },
      { time: '20:30', title: 'Grand Dîner & Gâteau des Mariés', location: 'Salle des Fêtes', description: 'Dîner étoilé suivi du DJ set' }
    ],
    story: [
      { date: '2020', title: 'La première rencontre', description: 'Un café partagé lors d’une conférence, prolongé jusqu’au coucher du soleil.' },
      { date: '2023', title: 'Le voyage à Florence', description: 'Sous les arcades du Ponte Vecchio, la certitude d’avoir trouvé son âme sœur.' },
      { date: '2025', title: 'La demande en mariage', description: 'Au sommet de la colline surplombant la baie, un oui rempli d’émotion.' }
    ],
    gallery: [
      { src: LOCAL_IMAGES.weddingCard, caption: 'Les fiançailles' },
      { src: LOCAL_IMAGES.classicEleganceCard, caption: 'La table d’honneur' },
      { src: LOCAL_IMAGES.heroDigitalInvitation, caption: 'Suite papier & cire' }
    ],
    wishes: [
      { id: 'w1', name: 'Karim & Amira', tag: 'Vœu', text: 'Toutes nos félicitations pour cette merveilleuse étape ! Hâte de danser !', likes: 18 },
      { id: 'w2', name: 'Famille Benali', tag: 'Bénédiction', text: 'Plein de bonheur, de santé et d’amour infini pour votre foyer.', likes: 24 }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: true,
    giftRegistryUrl: 'https://invitadz.com/liste/alicia-mario',
    enableDressCode: true
  },

  // 2. Maison Lumière · Villa Oliviers (Crémaillère Moderne)
  {
    id: 'maison-lumiere',
    title: 'Maison Lumière',
    subtitle: 'Pendaison de Crémaillère & Apéritif',
    hosts: 'Lina & Sami Benmeziane',
    category: 'housewarming',
    categoryTag: 'Crémaillère',
    date: '2026-06-27',
    time: '18:30',
    venueName: 'Villa Les Oliviers',
    venueAddress: '18 Chemin des Crêtes, Hydra',
    venueCity: 'Alger, Algérie',
    message: 'Nouveaux murs, nouvelles lumières et déjà tant de joie à partager. Venez découvrir notre nouveau chez-nous autour d’une table conviviale sous la pergola.',
    dressCode: 'Chic Décontracté (Lin, Terracotta & Sauge)',
    dressCodeColors: ['#C59B6D', '#7A8C72', '#FAF6F0', '#2E261F'],
    foilFinish: 'gold',
    fontPairing: 'modern',
    envelopeColor: '#F3ECE2',
    sealColor: '#9E6E49',
    sealMonogram: 'L · S',
    imageUrl: LOCAL_IMAGES.housewarmingModernCard,
    pageCount: 4,
    features: ['4 pages', 'RSVP', 'Code d’accès'],
    isFavorite: true,
    themePreset: 'champagne',
    hasCardFlip: true,
    hasFallingPetals: false,
    schedule: [
      { time: '18:30', title: 'Accueil & Visite de la Villa', location: 'Patio d’entrée', description: 'Découverte des espaces et boissons fraîches maison' },
      { time: '19:45', title: 'Toast de Bienvenue', location: 'Terrasse Panoramique', description: 'Petit mot d’accueil au coucher du soleil' },
      { time: '20:30', title: 'Buffet Méditerranéen & Musique', location: 'Jardin & Véranda', description: 'Mezzés, grillades légères et playlist lounge' }
    ],
    story: [
      { date: '2024', title: 'Le coup de cœur', description: 'Un jardin baigné de lumière et deux vieux oliviers qui nous ont immédiatement conquis.' },
      { date: '2026', title: 'Les clés en main', description: 'Après des mois d’architecture et de décoration, notre porte s’ouvre enfin pour nos proches.' }
    ],
    gallery: [
      { src: LOCAL_IMAGES.housewarmingModernCard, caption: 'La nouvelle terrasse' },
      { src: LOCAL_IMAGES.botanicalCard, caption: 'Détails botaniques' },
      { src: LOCAL_IMAGES.laptopShowcase, caption: 'Pass d’accueil digital' }
    ],
    wishes: [
      { id: 'ml-1', name: 'Nabil & Sarah', tag: 'Foyer', text: 'Félicitations pour ce magnifique cocon ! Hâte de visiter la terrasse !', likes: 19 }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: true,
    giftRegistryUrl: 'https://invitadz.com/liste/maison-lumiere',
    enableDressCode: true
  },

  // 3. Douceur Botanique (Baby & Bridal Shower)
  {
    id: 'douceur-botanique',
    title: 'Douceur Botanique',
    subtitle: 'Baby Shower & Goûter Enchanté',
    hosts: 'Mélissa & Walid',
    category: 'shower',
    categoryTag: 'Baby Shower',
    date: '2026-07-11',
    time: '15:30',
    venueName: 'Orangerie du Parc',
    venueAddress: '24 Allée des Jasmins',
    venueCity: 'Lyon, France',
    message: 'Un petit bonheur est en route ! Rejoignez-nous pour une après-midi pleine de tendresse, de jeux doux et de gourmandises avant l’arrivée de notre trésor.',
    dressCode: 'Pastels Doux (Beige, Sauge & Blush)',
    dressCodeColors: ['#EED6D8', '#B8C4B0', '#FAF6F0', '#C5A059'],
    foilFinish: 'rose-gold',
    fontPairing: 'cormorant',
    envelopeColor: '#FAF2F4',
    sealColor: '#C47C86',
    sealMonogram: 'BÉBÉ',
    imageUrl: LOCAL_IMAGES.showerFloralCard,
    pageCount: 5,
    features: ['5 pages', 'RSVP', 'Liste naissance'],
    isFavorite: true,
    themePreset: 'rose',
    hasCardFlip: true,
    hasFallingPetals: true,
    schedule: [
      { time: '15:30', title: 'Accueil & Bar à Thé Glacé', location: 'Verrière Fleurie', description: 'Accueil chaleureux, polaroïds souvenirs et petits fours' },
      { time: '16:30', title: 'Jeux & Pronostics Bébé', location: 'Salon Jardin', description: 'Devinettes, capsules temporelles et mots pour le futur bébé' },
      { time: '17:45', title: 'Gâteau & Ouverture des Vœux', location: 'Table Centrale', description: 'Pâtisseries artisanales et moments d’émotion' }
    ],
    gallery: [
      { src: LOCAL_IMAGES.showerFloralCard, caption: 'Décoration florale' },
      { src: LOCAL_IMAGES.roseVelvetCard, caption: 'Papeterie poudrée' },
      { src: LOCAL_IMAGES.mobileHands, caption: 'RSVP sur mobile' }
    ],
    wishes: [
      { id: 'db-1', name: 'Tata Samira', tag: 'Tendresse', text: 'Tellement heureuse d’accueillir ce petit ange très bientôt !', likes: 31 }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: true,
    giftRegistryUrl: 'https://invitadz.com/liste/douceur-botanique',
    enableDressCode: true
  },

  // 4. Bridal Tea · Jardin d'Hiver (Bridal Shower)
  {
    id: 'bridal-tea-orchidee',
    title: 'Bridal Tea · Orchidée',
    subtitle: 'Bridal Shower & Brunch Privé',
    hosts: 'Camille & ses Demoiselles d’Honneur',
    category: 'shower',
    categoryTag: 'Bridal Shower',
    date: '2026-08-08',
    time: '14:30',
    venueName: 'Salon Saint-Germain',
    venueAddress: '9 Rue des Fleurs',
    venueCity: 'Paris, France',
    message: 'Avant le grand « Oui », célébrons Camille autour d’un tea-time floral, de macarons signature et de confidences inoubliables entre amies.',
    dressCode: 'Blanc Nacré & Touches Dorées',
    dressCodeColors: ['#FFFFFF', '#EBD8A6', '#D4AF37', '#F7D0D8'],
    foilFinish: 'gold',
    fontPairing: 'cormorant',
    envelopeColor: '#FBF6F0',
    sealColor: '#B8935A',
    sealMonogram: 'C · B',
    imageUrl: LOCAL_IMAGES.botanicalCard,
    pageCount: 4,
    features: ['4 pages', 'RSVP', 'Livre d’or'],
    isFavorite: false,
    themePreset: 'rose',
    hasCardFlip: true,
    hasFallingPetals: true,
    schedule: [
      { time: '14:30', title: 'Tea-Time & Champagne Rosé', location: 'Salon d’Hiver', description: 'Sélection de thés grands crus et bouchées salées' },
      { time: '16:00', title: 'Atelier Couronnes & Quiz Mariée', location: 'Verrière', description: 'Création florale et souvenirs entre amies' },
      { time: '17:30', title: 'Pièce Montée de Macarons', location: 'Terrasse', description: 'Toasts d’amitié et séance photo' }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: true,
    giftRegistryUrl: 'https://invitadz.com/liste/camille-bridal',
    enableDressCode: true
  },

  // 5. L'Atelier Haussmann (Crémaillère Urbaine)
  {
    id: 'atelier-haussmann',
    title: 'L’Atelier Haussmann',
    subtitle: 'Housewarming & Soirée Vinyle',
    hosts: 'Mehdi & Claire',
    category: 'housewarming',
    categoryTag: 'Loft & Vinyle',
    date: '2026-09-05',
    time: '19:30',
    venueName: 'Appartement Haussmannien',
    venueAddress: '42 Avenue Foch',
    venueCity: 'Paris, France',
    message: 'Les cartons sont enfin rangés, les platines sont branchées ! Venez trinquer à notre nouvelle adresse pour une soirée chaleureuse au cœur de Paris.',
    dressCode: 'Élégant Urbain (Noir, Crème & Camel)',
    dressCodeColors: ['#1C1917', '#C5A059', '#F5EFE6', '#786D61'],
    foilFinish: 'gold',
    fontPairing: 'modern',
    envelopeColor: '#EDE6DC',
    sealColor: '#2B231D',
    sealMonogram: 'M & C',
    imageUrl: LOCAL_IMAGES.galaCard,
    pageCount: 4,
    features: ['4 pages', 'RSVP', 'Playlist Live'],
    isFavorite: false,
    themePreset: 'midnight',
    hasCardFlip: true,
    hasFallingPetals: false,
    schedule: [
      { time: '19:30', title: 'Apéritif & Visite', location: 'Grand Salon', description: 'Accueil chaleureux, fromages affinés et Mocktails' },
      { time: '21:00', title: 'Session Vinyle Soul & Jazz', location: 'Bibliothèque', description: 'Musique sur platine et ambiance feutrée' },
      { time: '22:30', title: 'Desserts & Espresso', location: 'Balcon Filant', description: 'Douceurs artisanales face aux toits de Paris' }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: false,
    enableDressCode: true
  },

  // 6. Amelia & Oliver (Cotswolds / Willowmere Estate)
  {
    id: 'amelia-oliver',
    title: 'Amelia & Oliver',
    subtitle: 'The Wedding Celebration',
    hosts: 'Amelia Hartley & Oliver Bennett',
    category: 'wedding',
    categoryTag: 'Cotswolds Botanique',
    date: '2026-09-12',
    time: '16:00',
    venueName: 'Willowmere Estate',
    venueAddress: 'Chipping Lane, Cotswolds',
    venueCity: 'Gloucestershire, UK',
    message: 'With joyful hearts, we invite you to share in the celebration of our marriage — an evening of vows, candlelight, and dancing beneath the old oaks of Willowmere Estate.',
    dressCode: 'Black Tie & Garden Florals',
    dressCodeColors: ['#B08D57', '#A65A4A', '#6E7B62', '#2A2521', '#FAF6F0'],
    foilFinish: 'gold',
    fontPairing: 'cormorant',
    envelopeColor: '#F7EDE0',
    sealColor: '#8A6234',
    sealMonogram: 'A & O',
    imageUrl: LOCAL_IMAGES.weddingCard,
    pageCount: 5,
    features: ['5 pages', 'RSVP', 'Compte à rebours', 'Carte 3D'],
    isFavorite: true,
    themePreset: 'champagne',
    hasCardFlip: true,
    hasFallingPetals: true,
    schedule: [
      { time: '16:00', title: 'The Ceremony', location: 'Willow Chapel', description: 'Please arrive by 3:30 PM. A two-minute walk from the main car park.' },
      { time: '17:30', title: 'Cocktails & Canapés', location: 'The Rose Garden', description: 'Champagne, canapés and string quartet in the afternoon sunlight.' },
      { time: '19:00', title: 'Dinner & Dancing', location: 'The Grand Marquee', description: 'A three-course seasonal menu followed by music and dancing under the stars.' }
    ],
    story: [
      { date: 'March 2019', title: 'The Rainy First Meeting', description: 'One umbrella, two coffees, and a conversation that lasted until the café closed.' },
      { date: 'August 2022', title: 'The Little House on Elm Street', description: 'We moved in with two mismatched chairs, a thriving monstera, and far too many books.' },
      { date: 'December 2024', title: 'The Question at Golden Hour', description: 'On a cliff path in Cornwall, with the sun going down and happy tears everywhere.' },
      { date: 'September 2026', title: 'The Wedding Day', description: 'And now, the best chapter yet — surrounded by everyone we love.' }
    ],
    gallery: [
      { src: LOCAL_IMAGES.weddingCard, caption: 'The Table Setting' },
      { src: LOCAL_IMAGES.botanicalCard, caption: 'The Rose Garden' },
      { src: LOCAL_IMAGES.classicEleganceCard, caption: 'Golden Hour' }
    ],
    wishes: [
      { id: 'ao-1', name: 'Eleanor Vance', tag: 'Love', text: 'So thrilled for you both! Can’t wait to celebrate in the Cotswolds.', likes: 21 },
      { id: 'ao-2', name: 'David & Clara', tag: 'Blessing', text: 'Wishing you a lifetime of joy and adventures together.', likes: 14 }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: true,
    giftRegistryUrl: 'https://invitadz.com/registry/amelia-oliver',
    enableDressCode: true
  },

  // 7. Elena & James (Emerald, Wax Seal & Rosewood Hall)
  {
    id: 'elena-james',
    title: 'Elena & James',
    subtitle: 'A Wedding Invitation',
    hosts: 'Elena & James',
    category: 'wedding',
    categoryTag: 'Émeraude & Cire',
    date: '2026-09-19',
    time: '15:30',
    venueName: 'Rosewood Hall',
    venueAddress: '12 Rose Garden Lane',
    venueCity: 'Willow Creek Valley',
    message: 'Together with their families, Elena & James invite you to celebrate their union beneath the willow arch in the rose garden.',
    dressCode: 'Garden Formal',
    dressCodeColors: ['#123128', '#E8C882', '#E8A7B6', '#F6EFE1', '#8A4256'],
    foilFinish: 'gold',
    fontPairing: 'cormorant',
    envelopeColor: '#0E2A23',
    sealColor: '#B25A72',
    sealMonogram: 'E & J',
    imageUrl: LOCAL_IMAGES.royalCelebrationCard,
    pageCount: 5,
    features: ['5 pages', 'RSVP', 'Sceau 3D', 'Galerie'],
    isFavorite: true,
    themePreset: 'emerald',
    hasCardFlip: true,
    hasFallingPetals: true,
    schedule: [
      { time: '15:30', title: 'The Ceremony', location: 'The Willow Chapel', description: 'Beneath the willow arch in the rose garden — bring your tears and best wishes.' },
      { time: '16:30', title: 'Golden Hour', location: 'The Terrace', description: 'Champagne, canapés and string quartet on the terrace while the sun turns the valley gold.' },
      { time: '18:30', title: 'The Feast', location: 'The Glasshouse', description: 'A candlelit five-course dinner in the glasshouse with toasts and laughter.' },
      { time: '21:00', title: 'First Dance & Festivities', location: 'The Ballroom', description: 'The floor opens, lanterns light up, and the band plays until the stars call time.' }
    ],
    story: [
      { date: 'The First Hello', title: 'A rainstorm & shared umbrella', description: 'A downpour, a crowded café awning, and James offering half his umbrella. The coffee went cold, the conversation never did.' },
      { date: 'Building Home', title: 'Two keys, one door', description: 'A flat with crooked shelves, a rescue cat named Fig, and Sunday pancakes that became a sacred tradition.' },
      { date: 'The Yes', title: 'Under the lantern festival', description: 'A thousand paper lanterns rising into the night, one knee on cobblestones, and Elena saying yes instantly.' }
    ],
    gallery: [
      { src: LOCAL_IMAGES.royalCelebrationCard, caption: 'Emerald Stationery' },
      { src: LOCAL_IMAGES.classicEleganceCard, caption: 'The Rings' },
      { src: LOCAL_IMAGES.villaComoCard, caption: 'Garden Reception' }
    ],
    wishes: [
      { id: 'ej-1', name: 'Sophia & Lucas', tag: 'Blessing', text: 'So magical! We are counting down the days with you two.', likes: 29 }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: false,
    enableDressCode: true
  },

  // 8. Aiden & Sophia (The Grand Palace, Udaipur)
  {
    id: 'aiden-sophia',
    title: 'Aiden & Sophia',
    subtitle: 'A Royal Celebration',
    hosts: 'Aiden Alexander & Sophia Laurent',
    category: 'wedding',
    categoryTag: 'Palais d’Or',
    date: '2026-12-12',
    time: '16:00',
    venueName: 'The Grand Palace',
    venueAddress: 'Lake Pichola',
    venueCity: 'Udaipur, Rajasthan',
    message: 'Together with their families, Aiden & Sophia request the honour of your presence at their royal wedding celebration.',
    dressCode: 'Formal & Festive (Gold, Pastels & Jewel Tones)',
    dressCodeColors: ['#C9A86A', '#FFFBF3', '#8C2F39', '#0E2A23'],
    foilFinish: 'gold',
    fontPairing: 'cormorant',
    envelopeColor: '#F5E3B8',
    sealColor: '#8C2F39',
    sealMonogram: 'A · S',
    imageUrl: LOCAL_IMAGES.classicEleganceCard,
    pageCount: 5,
    features: ['5 pages', 'RSVP', 'Pass QR', 'Thèmes'],
    isFavorite: true,
    themePreset: 'champagne',
    hasCardFlip: true,
    hasFallingPetals: true,
    schedule: [
      { time: '16:00', title: 'Royal Ceremony', location: 'Durbar Hall', description: 'Vows, ring exchange and blessings with traditional royal honors.' },
      { time: '19:00', title: 'Reception & Gala Dinner', location: 'Lakeside Lawns & Crystal Ballroom', description: 'Gourmet dinner, live music, toasts and starlight celebrations.' }
    ],
    story: [
      { date: '2019', title: 'First Meeting in Paris', description: 'Sharing one umbrella outside a little bookstore on Rue Mouffetard.' },
      { date: '2021', title: 'Santorini Sunsets', description: 'Seven days, three islands, and the quiet certainty that this was forever.' },
      { date: '2024', title: 'The Proposal under fairy lights', description: 'On a rooftop strung with fairy lights, Aiden knelt with his grandmother’s ring.' }
    ],
    gallery: [
      { src: LOCAL_IMAGES.classicEleganceCard, caption: 'Royal Gold Foil' },
      { src: LOCAL_IMAGES.royalCelebrationCard, caption: 'Evening Gala' },
      { src: LOCAL_IMAGES.heroDigitalInvitation, caption: 'Signature Suite' }
    ],
    wishes: [
      { id: 'as-1', name: 'Vikram & Sunita', tag: 'Ashirvaad', text: 'May your journey together be as majestic as Lake Pichola!', likes: 35 }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: true,
    giftRegistryUrl: 'https://invitadz.com/registry/aiden-sophia',
    enableDressCode: true
  },

  // 9. Elena & Matteo (Villa Ardenna, Lake Como)
  {
    id: 'elena-matteo',
    title: 'Elena & Matteo',
    subtitle: 'Wedding Celebration by the Lake',
    hosts: 'Elena Rossi & Matteo Bianchi',
    category: 'wedding',
    categoryTag: 'Riviera Italienne',
    date: '2026-09-12',
    time: '16:00',
    venueName: 'Villa Ardenna',
    venueAddress: 'Via Regina 42',
    venueCity: 'Lake Como, Italy',
    message: 'With full hearts, we invite you to share in the joy of our wedding celebration — an intimate afternoon by the lake, followed by dinner, dancing and starlight.',
    dressCode: 'Black Tie Optional',
    dressCodeColors: ['#A98663', '#8B6A4B', '#7E8B76', '#FBF9F6', '#211E1B'],
    foilFinish: 'gold',
    fontPairing: 'cormorant',
    envelopeColor: '#F0EAE2',
    sealColor: '#8B6A4B',
    sealMonogram: 'E & M',
    imageUrl: LOCAL_IMAGES.villaComoCard,
    pageCount: 5,
    features: ['5 pages', 'RSVP', 'Double-face 3D', 'Itinéraire'],
    isFavorite: false,
    themePreset: 'champagne',
    hasCardFlip: true,
    hasFallingPetals: true,
    schedule: [
      { time: '16:00', title: 'The Ceremony', location: 'Garden Terrace', description: 'Exchange of vows overlooking Lake Como with a live string trio.' },
      { time: '17:00', title: 'Aperitivo & Photographs', location: 'Stone Terrace', description: 'Prosecco, music and antipasti in the garden at golden hour.' },
      { time: '19:00', title: 'Dinner & Toasts', location: 'Orangery Hall', description: 'Four-course seated dinner celebrating authentic regional Italian flavours.' },
      { time: '21:30', title: 'First Dance & Midnight Party', location: 'Under the Stars', description: 'Live band beneath the olive trees with espresso, dolci and sparklers.' }
    ],
    story: [
      { date: '2018 — The Beginning', title: 'A rainy evening in Milan', description: 'Outside a tiny bookshop in Milan, waiting for the rain to stop. Coffee followed and the conversation never stopped.' },
      { date: '2025 — The Question', title: 'Beneath the olive trees', description: 'On a hillside above Lake Como at the exact hour the light turns gold, Matteo asked.' }
    ],
    gallery: [
      { src: LOCAL_IMAGES.villaComoCard, caption: 'The Ceremony Lawn' },
      { src: LOCAL_IMAGES.botanicalCard, caption: 'Dinner by Candlelight' },
      { src: LOCAL_IMAGES.weddingCard, caption: 'Florals in Bloom' }
    ],
    wishes: [
      { id: 'em-1', name: 'Giulia & Marco', tag: 'Auguri', text: 'Congratulazioni di cuore! Non vediamo l’ora di brindare sul lago!', likes: 25 }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: true,
    giftRegistryUrl: 'https://invitadz.com/registry/elena-matteo',
    enableDressCode: true
  },

  // 10. Aarav & Diya (Royal Marigold Mandap & Saptapadi)
  {
    id: 'aarav-diya',
    title: 'Aarav & Diya',
    subtitle: 'A Royal Hindu Vivah',
    hosts: 'Sharma & Kapoor Parivaar',
    category: 'traditional',
    categoryTag: 'Royal Mandap 3D',
    date: '2027-02-12',
    time: '18:00',
    venueName: 'City Palace, Chandra Mahal',
    venueAddress: 'Gangori Bazaar, Pink City',
    venueCity: 'Jaipur, Rajasthan',
    message: '॥ श्री गणेशाय नमः ॥ With the blessings of our families, Aarav & Diya invite you to witness their sacred pheras around the holy fire at City Palace.',
    dressCode: 'Royal Ethnic / Sherwani / Silk Saree / Lehenga',
    dressCodeColors: ['#D4AF37', '#9D2B3D', '#F6E27A', '#1E3A32', '#FFF8E7'],
    foilFinish: 'gold',
    fontPairing: 'cormorant',
    envelopeColor: '#421524',
    sealColor: '#9B2F44',
    sealMonogram: 'A · D',
    imageUrl: LOCAL_IMAGES.royalCelebrationCard,
    pageCount: 5,
    features: ['5 pages', 'RSVP', '7 Pheras', 'Pass QR'],
    isFavorite: true,
    themePreset: 'midnight',
    hasCardFlip: true,
    hasFallingPetals: true,
    schedule: [
      { time: '10:00', title: 'Haldi Ceremony', location: 'Sharma Niwas', description: 'Turmeric, marigolds, laughter and filter coffee.' },
      { time: '16:00', title: 'Mehndi Utsav', location: 'Kapoor Villa', description: 'Intricate henna, bangles, folk music and chaat counters.' },
      { time: '17:00', title: 'Baraat Swagat', location: 'City Palace Main Gate', description: 'Dhol, band-baaja and grand welcoming of the groom.' },
      { time: '19:42', title: 'Shubh Muhurat — 7 Pheras', location: 'Lakeside Mandap', description: 'Sacred vows around the holy havan kund.' },
      { time: '21:00', title: 'Grand Royal Feast & Reception', location: 'Durbar Hall', description: 'Pure Veg & Satvik feast with live music and fireworks.' }
    ],
    pherases: [
      { step: 1, title: '1. Nourishment', desc: 'Together we shall provide food, prosperity and a home filled with abundance.', sanskrit: '॥ पहला फेरा — अन्न ॥' },
      { step: 2, title: '2. Strength', desc: 'We shall protect each other in body, mind and spirit through every storm.', sanskrit: '॥ दूसरा फेरा — शक्ति ॥' },
      { step: 3, title: '3. Prosperity', desc: 'We shall grow in wealth and wisdom, sharing all blessings with family and dharma.', sanskrit: '॥ तीसरा फेरा — धन ॥' },
      { step: 4, title: '4. Happiness', desc: 'We promise joy, friendship and laughter. Every sorrow divided, every happiness multiplied.', sanskrit: '॥ चौथा फेरा — सुख ॥' },
      { step: 5, title: '5. Family', desc: 'We shall honour our parents, raise noble children and keep our traditions alive.', sanskrit: '॥ पाँचवाँ फेरा — संतान ॥' },
      { step: 6, title: '6. Health & Harmony', desc: 'We vow to care for each other’s health, to live in peace and lifelong understanding.', sanskrit: '॥ छठा फेरा — स्वास्थ्य ॥' },
      { step: 7, title: '7. Eternal Togetherness', desc: 'With this final circle we become one soul — partners for this life and all to come.', sanskrit: '॥ सातवाँ फेरा — साथ ॥' }
    ],
    wishes: [
      { id: 'ad-1', name: 'Nani Ji', tag: 'Ashirvaad', text: 'Sada khush raho beta. May your jodi shine like the moon and stars!', likes: 48 },
      { id: 'ad-2', name: 'Rohan & Sangeet Squad', tag: 'Dhamaka', text: 'Get ready for the dance battle! The trophy is coming with us!', likes: 32 }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: true,
    giftRegistryUrl: 'https://invitadz.com/shagun/aarav-diya',
    enableDressCode: true
  },

  // 11. Tradition Algérienne (Henné & Mariage)
  {
    id: 'tradition-algerienne',
    title: 'Tradition Algérienne',
    subtitle: 'Soirée de Fiançailles & Henné',
    hosts: 'Yasmine & Mehdi',
    category: 'traditional',
    categoryTag: 'Algérien',
    date: '2026-08-22',
    time: '19:00',
    venueName: 'Palais Dar Djemila',
    venueAddress: 'Vieux Chéraga',
    venueCity: 'Alger, Algérie',
    message: 'Dans le respect de nos traditions et la ferveur de nos familles, nous serions honorés de célébrer la cérémonie du Henné et de notre mariage traditionnel à vos côtés.',
    dressCode: 'Tenue traditionnelle (Karakou, Caftan, Chéchia)',
    dressCodeColors: ['#1B4332', '#D4AF37', '#800020', '#FAF9F6'],
    foilFinish: 'gold',
    fontPairing: 'cormorant',
    envelopeColor: '#173627',
    sealColor: '#B8860B',
    sealMonogram: 'Y & M',
    imageUrl: LOCAL_IMAGES.traditionAlgerienneCard,
    pageCount: 5,
    features: ['5 pages', 'RSVP', 'Galerie'],
    isFavorite: true,
    themePreset: 'emerald',
    hasCardFlip: true,
    hasFallingPetals: true,
    schedule: [
      { time: '19:00', title: 'Accueil & Gâteaux Traditionnels', location: 'Patio Andalou', description: 'Accueil au son de la zorna et thé à la menthe' },
      { time: '21:00', title: 'Cérémonie du Henné', location: 'Salon d’Or', description: 'Parures traditionnelles et chants algérois' },
      { time: '22:30', title: 'Dîner de Fête & Musique Chaâbi', location: 'Grande Salle', description: 'Couscous royal d’exception et douceurs' }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: false,
    enableDressCode: true
  },

  // 12. Rose Velvet (Fiançailles Romantiques)
  {
    id: 'rose-velvet',
    title: 'Rose Velvet',
    subtitle: 'Fiançailles & Dîner Privé',
    hosts: 'Inès & Rayan',
    category: 'engagement',
    categoryTag: 'Romantique',
    date: '2026-07-18',
    time: '18:00',
    venueName: 'Villa Rose Blanche',
    venueAddress: 'Les Crêtes',
    venueCity: 'Oran, Algérie',
    message: 'Une nouvelle page s’ouvre sous les étoiles d’Oran. Venez partager l’émotion de nos fiançailles au milieu des roses et de douces mélodies.',
    dressCode: 'Tons poudrés & élégance florale',
    dressCodeColors: ['#F7D0D8', '#E6A15C', '#FAF0E6', '#2C3E50'],
    foilFinish: 'rose-gold',
    fontPairing: 'cormorant',
    envelopeColor: '#EED6D8',
    sealColor: '#C47C86',
    sealMonogram: 'I & R',
    imageUrl: LOCAL_IMAGES.roseVelvetCard,
    pageCount: 5,
    features: ['5 pages', 'RSVP', 'Musique'],
    isFavorite: false,
    themePreset: 'rose',
    hasCardFlip: true,
    hasFallingPetals: true,
    schedule: [
      { time: '18:00', title: 'Cocktail au Crépuscule', location: 'Terrasse Vue Baie', description: 'Cocktails signature et violoniste live' },
      { time: '20:00', title: 'Échange des Bagues', location: 'Belvédère Fleuri', description: 'Moments d’émotion avec les proches' },
      { time: '21:30', title: 'Dîner sous les Lanternes', location: 'Jardin Intérieur', description: 'Buffet raffiné et festivités' }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: true,
    giftRegistryUrl: 'https://invitadz.com/liste/ines-rayan',
    enableDressCode: true
  },

  // 13. Isabella · Twenty-Five (25th Birthday Celebration & 3D Cube)
  {
    id: 'isabella-twenty-five',
    title: 'Isabella · Twenty-Five',
    subtitle: '25th Birthday Celebration & Gala',
    hosts: 'Isabella Moreau',
    category: 'birthday',
    categoryTag: '25 Ans · Élégance',
    date: '2026-06-14',
    time: '19:00',
    venueName: 'The Rosewood Conservatory',
    venueAddress: '1420 Vineyard Lane',
    venueCity: 'Napa Valley, CA',
    message: 'Apportez vos plus beaux souvenirs, vos pas de danse les plus audacieux et un vœu pour la décennie qui commence — nous nous occupons de tout le reste.',
    dressCode: 'Garden Formal (Tons crème, champagne et touches dorées)',
    dressCodeColors: ['#C8A253', '#FAF6EF', '#E8D3A0', '#171512'],
    foilFinish: 'gold',
    fontPairing: 'cormorant',
    envelopeColor: '#FBEEF0',
    sealColor: '#C8A253',
    sealMonogram: 'I · 25',
    imageUrl: LOCAL_IMAGES.birthdayGoldenCard,
    pageCount: 5,
    features: ['5 pages', 'RSVP', 'Cube 3D'],
    isFavorite: true,
    themePreset: 'champagne',
    hasCardFlip: true,
    hasFallingPetals: true,
    hasCube3D: true,
    age: 25,
    schedule: [
      { time: '18:30', title: 'Arrival & Cocktails', location: 'Terrasse Ensoleillée', description: 'Accueil au champagne, canapés fins et coucher de soleil' },
      { time: '19:30', title: 'Dinner is Served', location: 'Grande Serre', description: 'Menu gastronomique 4 services accord mets et vins' },
      { time: '21:00', title: 'The Toast', location: 'Salon d’Or', description: 'Portons un toast à 25 années extraordinaires' },
      { time: '21:30', title: 'Cake & Candles', location: 'Belvédère', description: 'Faites un vœu et soufflons les 25 bougies' },
      { time: '22:00', title: 'Dancing & DJ Marlowe', location: 'Piste de Danse', description: 'Sets rythmés jusqu’à minuit sous les étoiles' }
    ],
    story: [
      { date: 'Chapitre 1', title: 'Vingt-cinq ans de rires', description: 'Un voyage guidé par la curiosité, les amitiés indéfectibles et la passion.' },
      { date: 'Chapitre 2', title: 'Les amitiés précieuses', description: 'Entourée de ceux qui ont rendu chaque pas mémorable et joyeux.' }
    ],
    gallery: [
      { src: LOCAL_IMAGES.birthdayGoldenCard, caption: 'Gâteau & Bougies' },
      { src: LOCAL_IMAGES.galaCard, caption: 'Soirée de Gala' },
      { src: LOCAL_IMAGES.aliciaMarioCard, caption: 'Détails dorés' }
    ],
    wishes: [
      { id: 'is-1', name: 'Camille & Julien', tag: 'Anniversaire', text: 'Joyeux 25 ans ma belle ! Tellement hâte de fêter ça à Napa !', likes: 28 }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: false,
    enableDressCode: true
  },

  // 14. Aurelia's Golden Hour (30th Birthday Soirée)
  {
    id: 'aurelia-golden-hour',
    title: 'Aurelia’s Golden Hour',
    subtitle: '30th Birthday Soirée',
    hosts: 'Aurelia (Est. 1996)',
    category: 'birthday',
    categoryTag: '30 Ans · Golden Hour',
    date: '2026-07-18',
    time: '19:00',
    venueName: 'The Glasshouse Estate',
    venueAddress: '42 Willow Lane, Rutherford',
    venueCity: 'Napa Valley, CA',
    message: 'Chandelles, quatuor à cordes et lucioles au crépuscule. Rejoignez-nous pour célébrer trente années solaires lors d’une soirée inoubliable.',
    dressCode: 'Garden Formal (Terracotta, Champagne & Olive)',
    dressCodeColors: ['#D8A34A', '#E2593B', '#F0B95C', '#2F6B5C', '#140F0B'],
    foilFinish: 'gold',
    fontPairing: 'cormorant',
    envelopeColor: '#FBF4E9',
    sealColor: '#D8A34A',
    sealMonogram: 'A · 30',
    imageUrl: LOCAL_IMAGES.galaCard,
    pageCount: 5,
    features: ['5 pages', 'RSVP', 'Quatuor live'],
    isFavorite: true,
    themePreset: 'champagne',
    hasCardFlip: true,
    hasFallingPetals: true,
    age: 30,
    schedule: [
      { time: '19:00', title: 'Arrivée & Cocktails Golden Hour', location: 'Terrasse des Vignes', description: 'Spritz signature, guitare acoustique et lumière ambrée' },
      { time: '20:15', title: 'Dîner sous les Guirlandes', location: 'Grande Table Étoilée', description: 'Menu 4 services de saison servi au milieu des vignes' },
      { time: '22:00', title: 'Toasts, Gâteau & Première Danse', location: 'Salon de Verre', description: 'Discours émouvants et découpe du gâteau aux éclats d’or' },
      { time: '23:30', title: 'Piste de Danse & Feux d’Artifice', location: 'Jardins Extérieurs', description: 'DJ set et ciel illuminé au-dessus du domaine' }
    ],
    gallery: [
      { src: LOCAL_IMAGES.galaCard, caption: 'Pluie d’Or' },
      { src: LOCAL_IMAGES.birthdayGoldenCard, caption: 'Table Festive' },
      { src: LOCAL_IMAGES.villaComoCard, caption: 'Terrasse au crépuscule' }
    ],
    wishes: [
      { id: 'au-1', name: 'Laura & Marc', tag: 'Amitié', text: '30 ans magnifiques pour une femme exceptionnelle ! Prépare-toi à danser !', likes: 29 }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: true,
    giftRegistryUrl: 'https://invitadz.com/liste/aurelia-30ans',
    enableDressCode: true
  },

  // 15. Promotion Prestige · Remise de Diplôme
  {
    id: 'promotion-prestige',
    title: 'Promotion Prestige',
    subtitle: 'Cérémonie de Remise des Diplômes',
    hosts: 'promotion Architectes & Ingénieurs 2026',
    category: 'graduation',
    categoryTag: 'Graduation',
    date: '2026-07-04',
    time: '17:00',
    venueName: 'Grand Auditorium & Jardins',
    venueAddress: 'Campus Universitaire Central',
    venueCity: 'Alger, Algérie',
    message: 'Des années d’efforts, de nuits blanches et de passion récompensées. Venez célébrer ce diplôme et l’avenir prometteur qui commence aujourd’hui.',
    dressCode: 'Tenue de Soirée & Toge Académique',
    dressCodeColors: ['#1C1917', '#D4AF37', '#FAF8F5', '#243226'],
    foilFinish: 'gold',
    fontPairing: 'didot',
    envelopeColor: '#1E242B',
    sealColor: '#C5A059',
    sealMonogram: '2026',
    imageUrl: LOCAL_IMAGES.laptopShowcase,
    pageCount: 4,
    features: ['4 pages', 'RSVP', 'Pass QR'],
    isFavorite: false,
    themePreset: 'midnight',
    hasCardFlip: true,
    hasFallingPetals: false,
    schedule: [
      { time: '17:00', title: 'Accueil des Familles & Photos', location: 'Parvis Principal', description: 'Séance photo officielle avec toges et lauriers' },
      { time: '18:00', title: 'Discours & Remise des Parchemins', location: 'Grand Auditorium', description: 'Hommage aux majors de promotion et professeurs' },
      { time: '20:00', title: 'Cocktail Dînatoire de Gala', location: 'Jardin d’Honneur', description: 'Buffet festif et soirée musicale' }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: false,
    enableDressCode: true
  },

  // 16. Layali Ramadan · Iftar & Soirée Andalouse
  {
    id: 'layali-ramadan',
    title: 'Layali Al-Qamar',
    subtitle: 'Grand Iftar & Soirée Musicale',
    hosts: 'Famille Mansouri & Amis',
    category: 'ramadan',
    categoryTag: 'Ramadan & Aïd',
    date: '2027-03-14',
    time: '18:45',
    venueName: 'Riad El-Andalous',
    venueAddress: 'Rue des Jasmins, Casbah',
    venueCity: 'Alger, Algérie',
    message: 'Sous la lueur des lanternes en laiton et la douceur de la musique andalouse, partageons un Iftar chaleureux suivi du thé à la menthe et des douceurs orientales.',
    dressCode: 'Tenue Traditionnelle & Touches Dorées',
    dressCodeColors: ['#0E2A23', '#D4AF37', '#FAF6EF', '#9E6E49'],
    foilFinish: 'gold',
    fontPairing: 'cormorant',
    envelopeColor: '#0E2A23',
    sealColor: '#C5A059',
    sealMonogram: '☾ ★',
    imageUrl: LOCAL_IMAGES.traditionAlgerienneCard,
    pageCount: 4,
    features: ['4 pages', 'RSVP', 'Ambiance Oud'],
    isFavorite: true,
    themePreset: 'emerald',
    hasCardFlip: true,
    hasFallingPetals: false,
    schedule: [
      { time: '18:45', title: 'Rupture du Jeûne & Dattes Royales', location: 'Patio de la Fontaine', description: 'Chorba, boureks et accueil fraternel' },
      { time: '19:45', title: 'Dîner Gastronomique', location: 'Salle Mauresque', description: 'Plats traditionnels revisités aux épices douces' },
      { time: '21:15', title: 'Qahwa, Makrouds & Luth Oud', location: 'Salon des Lanternes', description: 'Veillée conviviale au son du oud andalou' }
    ],
    enableRsvp: true,
    enableCountdown: true,
    enableMusic: true,
    enableGiftRegistry: false,
    enableDressCode: true
  }
];

export const INITIAL_GUESTS: GuestResponse[] = [
  {
    id: 'g-1',
    name: 'Karim & Amira Belkacem',
    email: 'karim.belkacem@example.dz',
    status: 'confirmed',
    guestsCount: 2,
    dietaryPreference: 'halal',
    note: 'Toutes nos félicitations ! Hâte de partager ce grand moment avec vous.',
    respondedAt: 'Hier à 15:40',
    ticketCode: 'DZ-7482',
    tableNumber: 'Table des Lys'
  },
  {
    id: 'g-2',
    name: 'Sarah Benali',
    email: 'sarah.b@studio.dz',
    status: 'confirmed',
    guestsCount: 1,
    dietaryPreference: 'vegetarian',
    dietaryDetails: 'Régime végétarien sans crustacés',
    note: 'L’invitation numérique est sublime, le sceau s’ouvre avec tant de charme !',
    respondedAt: 'Il y a 2 jours',
    ticketCode: 'DZ-9134',
    tableNumber: 'Table Jasmine'
  },
  {
    id: 'g-3',
    name: 'Tarik & Leila Mansouri',
    email: 'tarik.mansouri@oran-archi.dz',
    status: 'confirmed',
    guestsCount: 3,
    dietaryPreference: 'halal',
    note: 'Présents avec grand bonheur pour célébrer nos familles réunies.',
    respondedAt: 'Il y a 3 jours',
    ticketCode: 'DZ-6021',
    tableNumber: 'Table Orchidée'
  },
  {
    id: 'g-4',
    name: 'Nadia Khelifi',
    email: 'nadia.k@paris.fr',
    status: 'declined',
    guestsCount: 1,
    dietaryPreference: 'standard',
    note: 'De tout cœur avec vous depuis l’étranger. Mes plus sincères vœux de bonheur.',
    respondedAt: 'Il y a 4 jours'
  },
  {
    id: 'g-5',
    name: 'Sofiane & Meriem Haddad',
    email: 'sofiane.haddad@gmail.com',
    status: 'pending',
    guestsCount: 2,
    dietaryPreference: 'halal'
  }
];
