import type {
  GalleryPhoto,
  HorizontalShowcaseChapter,
  SareeCategory,
  SareeProduct,
} from '../types/saree';

export const SAREE_CATEGORIES: readonly SareeCategory[] = [
  'Kanchipuram Silk Sarees',
  'Bridal Silk Sarees',
  'Banarasi Sarees',
  'Traditional Silk Sarees',
  'Designer Sarees',
  'Festive Collection',
] as const;

export const CATEGORY_EDITORIAL_META: Record<
  SareeCategory,
  { subtitle: string; occasion: string }
> = {
  'Kanchipuram Silk Sarees': {
    subtitle: 'Lustrous Temple Borders & Timeless Zari Elegance',
    occasion: 'Weddings & Sacred Ceremonies',
  },
  'Bridal Silk Sarees': {
    subtitle: 'Regal Silks Curated for the Wedding Mandap',
    occasion: 'Muhurtham & Bridal Trousseau',
  },
  'Banarasi Sarees': {
    subtitle: 'Intricate Brocade Grace & Celebration Poise',
    occasion: 'Receptions & Evening Gatherings',
  },
  'Traditional Silk Sarees': {
    subtitle: 'Classic Indian Drape for Cherished Family Traditions',
    occasion: 'Rituals & Cultural Celebrations',
  },
  'Designer Sarees': {
    subtitle: 'Refined Contemporary Silhouettes in Rich Silk',
    occasion: 'Sangeet & Special Occasions',
  },
  'Festive Collection': {
    subtitle: 'Radiant Hues & Celebratory Silk Craftsmanship',
    occasion: 'Festivals & Auspicious Occasions',
  },
};

export const HORIZONTAL_SHOWCASE_CHAPTERS: HorizontalShowcaseChapter[] = [
  {
    id: 'chapter-bridal',
    indexLabel: '01',
    layoutVariant: 'bridal',
    category: 'Bridal Silk Sarees',
    title: 'Bridal Sarees',
    subtitle: 'For Your Most Beautiful Beginning',
    description:
      'Regal silk drapes envisioned for wedding vows, bridal entrances, and treasured family heirlooms.',
    motifLabel: 'Bridal Trousseau',
    accentTone: 'maroon',
  },
  {
    id: 'chapter-traditional',
    indexLabel: '02',
    layoutVariant: 'traditional',
    category: 'Traditional Silk Sarees',
    title: 'Traditional Silk',
    subtitle: 'Rooted in Cultural Grace',
    description:
      'Classic silk palettes and refined borders celebrating enduring Indian tradition across generations.',
    motifLabel: 'Classic Drape',
    accentTone: 'ivory',
  },
  {
    id: 'chapter-wedding',
    indexLabel: '03',
    layoutVariant: 'wedding',
    category: 'Kanchipuram Silk Sarees',
    title: 'Wedding Collections',
    subtitle: 'Grandeur in Every Fold',
    description:
      'Kanchipuram and Banarasi silks selected for weddings, receptions, and celebratory milestones.',
    motifLabel: 'Wedding Edit',
    accentTone: 'charcoal',
  },
  {
    id: 'chapter-festive',
    indexLabel: '04',
    layoutVariant: 'festive',
    category: 'Festive Collection',
    title: 'Festive Sarees',
    subtitle: 'Luminous Joy & Celebration',
    description:
      'Vibrant, poised silk collections curated for festivals, family gatherings, and auspicious days.',
    motifLabel: 'Festive Edit',
    accentTone: 'burgundy',
  },
];

/**
 * Curated & enhanced showroom sarees from `saree images/`.
 * Prices are intentionally omitted unless explicitly supplied by the showroom.
 */
export const SAREE_PRODUCTS: SareeProduct[] = [
  {
    id: 'spc-bridal-01',
    name: 'Crimson Floral Zari Bridal Silk',
    category: 'Bridal Silk Sarees',
    image: '/media/sarees/bridal-crimson-gold.jpg',
    runwayCutout: '/media/runway/bridal-crimson.png',
    description:
      'Auspicious bridal crimson silk woven with delicate floral gold brocade and a luminous temple-motif zari border.',
    featured: true,
    available: true,
    occasion: 'Bridal Muhurtham',
  },
  {
    id: 'spc-kanchi-01',
    name: 'Turmeric Yellow & Maroon Border Kanchipuram Silk',
    category: 'Kanchipuram Silk Sarees',
    image: '/media/sarees/kanchipuram-yellow-red.jpg',
    description:
      'Radiant haldi-yellow floral silk body framed by a rich kumkum-maroon peacock and lotus zari border.',
    featured: true,
    available: true,
    occasion: 'Wedding & Auspicious Ceremonies',
  },
  {
    id: 'spc-kanchi-02',
    name: 'Royal Indigo & Antique Gold Kanchipuram Silk',
    category: 'Kanchipuram Silk Sarees',
    image: '/media/sarees/kanchipuram-indigo-gold.jpg',
    description:
      'Deep midnight-indigo silk adorned with all-over botanical gold zari and an ornate lotus-paisley border.',
    featured: true,
    available: true,
    occasion: 'Wedding Reception & Celebrations',
  },
  {
    id: 'spc-bridal-02',
    name: 'Vermilion Red Floral Brocade Bridal Silk',
    category: 'Bridal Silk Sarees',
    image: '/media/sarees/bridal-vermilion-zari.jpg',
    runwayCutout: '/media/runway/bridal-vermilion.png',
    description:
      'Vibrant vermilion bridal silk draped with dense golden floral vines and a wide traditional zari border.',
    featured: true,
    available: true,
    occasion: 'Bridal Trousseau',
  },
  {
    id: 'spc-trad-01',
    name: 'Mango Saffron & Crimson Check Traditional Silk',
    category: 'Traditional Silk Sarees',
    image: '/media/sarees/traditional-yellow-crimson.jpg',
    runwayCutout: '/media/runway/trad-mango-red.png',
    description:
      'Glowing saffron-yellow traditional silk patterned with subtle golden checks and a classic red peacock border.',
    featured: true,
    available: true,
    occasion: 'Festivals & Temple Ceremonies',
  },
  {
    id: 'spc-banarasi-01',
    name: 'Wine Maroon & Gold Paisleys Banarasi Silk',
    category: 'Banarasi Sarees',
    image: '/media/sarees/banarasi-wine-gold.jpg',
    runwayCutout: '/media/runway/banarasi-wine.png',
    description:
      'Deep wine-maroon silk woven with intricate antique-gold paisley jaal and a geometric check zari border.',
    featured: true,
    available: true,
    occasion: 'Evening Reception & Wedding',
  },
  {
    id: 'spc-bridal-03',
    name: 'Deep Maroon Royal Pleats Bridal Silk',
    category: 'Bridal Silk Sarees',
    image: '/media/sarees/bridal-maroon-pleats.jpg',
    description:
      'Rich deep maroon silk featuring classical floral-medallion zari across radiant fanned pleats.',
    featured: false,
    available: true,
    occasion: 'Bridal Ceremony',
  },
  {
    id: 'spc-kanchi-03',
    name: 'Ruby Maroon & Gold Temple Kanchipuram Silk',
    category: 'Kanchipuram Silk Sarees',
    image: '/media/sarees/kanchipuram-ruby-gold.jpg',
    description:
      'Classic ruby-maroon silk enriched with fine floral brocade and a contrasting gleaming gold border.',
    featured: false,
    available: true,
    occasion: 'Wedding & Family Celebrations',
  },
  {
    id: 'spc-banarasi-02',
    name: 'Bronze & Champagne Zari Brocade Silk',
    category: 'Banarasi Sarees',
    image: '/media/sarees/banarasi-bronze-champagne.jpg',
    description:
      'Warm bronze-brown brocade body complemented by luminous champagne-gold and lilac zari borders.',
    featured: false,
    available: true,
    occasion: 'Receptions & Special Gatherings',
  },
  {
    id: 'spc-trad-02',
    name: 'Ivory Cream & Emerald Temple Silk',
    category: 'Traditional Silk Sarees',
    image: '/media/sarees/traditional-ivory-temple.jpg',
    description:
      'Graceful cream-ivory pleated silk paired with a traditional deep forest-green figure-motif border.',
    featured: false,
    available: true,
    occasion: 'Traditional Rituals & Mornings',
  },
  {
    id: 'spc-trad-03',
    name: 'Pure Haldi Golden Yellow Traditional Silk',
    category: 'Traditional Silk Sarees',
    image: '/media/sarees/traditional-haldi-yellow.jpg',
    runwayCutout: '/media/runway/trad-haldi-yellow.png',
    description:
      'Luminous golden-yellow pure silk with delicate self-toned floral motifs and classic zari border.',
    featured: false,
    available: true,
    occasion: 'Haldi, Festivals & Celebrations',
  },
  {
    id: 'spc-designer-01',
    name: 'Rose Champagne & Wine Tissue Designer Silk',
    category: 'Designer Sarees',
    image: '/media/sarees/designer-rose-champagne.jpg',
    runwayCutout: '/media/runway/designer-rose.png',
    description:
      'Lustrous metallic rose-champagne tissue silk accented with deep wine floral borders.',
    featured: false,
    available: true,
    occasion: 'Sangeet & Cocktail Celebrations',
  },
  {
    id: 'spc-designer-02',
    name: 'Silver Pearl & Platinum Zari Designer Silk',
    category: 'Designer Sarees',
    image: '/media/sarees/designer-silver-pearl.jpg',
    description:
      'Sleek silver-pearl silk woven with refined platinum-toned zari motifs for contemporary elegance.',
    featured: false,
    available: true,
    occasion: 'Evening Parties & Receptions',
  },
  {
    id: 'spc-festive-01',
    name: 'Royal Orchid Violet & Gold Festive Silk',
    category: 'Festive Collection',
    image: '/media/sarees/festive-orchid-violet.jpg',
    runwayCutout: '/media/runway/festive-violet.png',
    description:
      'Vibrant orchid-violet silk adorned with golden floral vines and a radiant broad zari border.',
    featured: false,
    available: true,
    occasion: 'Festivals & Celebratory Evenings',
  },
  {
    id: 'spc-festive-02',
    name: 'Rani Pink & Golden Butti Festive Silk',
    category: 'Festive Collection',
    image: '/media/sarees/festive-rani-pink.jpg',
    runwayCutout: '/media/runway/festive-rani-pink.png',
    description:
      'Joyful rani-pink silk checked with golden peacock buttis and finished with a luminous zari border.',
    featured: false,
    available: true,
    occasion: 'Festivals & Bridal Showers',
  },
  {
    id: 'spc-festive-03',
    name: 'Parrot Emerald & Royal Violet Festive Silk',
    category: 'Festive Collection',
    image: '/media/sarees/festive-emerald-violet.jpg',
    description:
      'Striking emerald-green silk paired with a rich royal-violet and gold temple contrast border.',
    featured: false,
    available: true,
    occasion: 'Festivals & Auspicious Days',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = SAREE_PRODUCTS.slice(0, 9).map(
  (product, idx) => ({
    id: `gal-${product.id}`,
    src: product.image,
    alt: product.name,
    category: product.category,
    aspect: idx % 3 === 0 ? 'tall' : idx % 2 === 0 ? 'portrait' : 'landscape',
  })
);

/**
 * All 11 AI woman-wearing-saree portraits from `ai saree images/`
 * processed as borderless white-runway PNGs in `public/media/models/`.
 */
export const TRY_THE_LOOK_MODELS: SareeProduct[] = [
  {
    id: 'look-crimson-bridal',
    name: 'Crimson Floral Zari Bridal Silk',
    category: 'Bridal Silk Sarees',
    image: '/media/models/model-crimson-bridal.png',
    modelImage: '/media/models/model-crimson-bridal.png',
    description:
      'Auspicious crimson bridal silk draped with delicate floral gold brocade and a luminous temple-motif zari pallu.',
    featured: true,
    available: true,
    occasion: 'Bridal Muhurtham',
  },
  {
    id: 'look-yellow-traditional',
    name: 'Pure Haldi Golden Yellow Traditional Silk',
    category: 'Traditional Silk Sarees',
    image: '/media/models/model-yellow-traditional.png',
    modelImage: '/media/models/model-yellow-traditional.png',
    description:
      'Luminous golden-yellow pure silk woven with self-toned floral vines and a radiant zari pallu.',
    featured: true,
    available: true,
    occasion: 'Haldi & Auspicious Ceremonies',
  },
  {
    id: 'look-indigo-kanchipuram',
    name: 'Royal Indigo & Antique Gold Kanchipuram Silk',
    category: 'Kanchipuram Silk Sarees',
    image: '/media/models/model-indigo-kanchipuram.png',
    modelImage: '/media/models/model-indigo-kanchipuram.png',
    description:
      'Deep midnight-indigo silk adorned with all-over botanical gold zari and an ornate temple border.',
    featured: true,
    available: true,
    occasion: 'Wedding Reception',
  },
  {
    id: 'look-emerald-crimson',
    name: 'Emerald Green & Crimson Border Kanchipuram Silk',
    category: 'Kanchipuram Silk Sarees',
    image: '/media/models/model-emerald-crimson.png',
    modelImage: '/media/models/model-emerald-crimson.png',
    description:
      'Deep temple-emerald silk patterned with golden motifs and a striking crimson-red zari border.',
    featured: true,
    available: true,
    occasion: 'Weddings & Sacred Rituals',
  },
  {
    id: 'look-wine-banarasi',
    name: 'Wine Maroon & Gold Brocade Banarasi Silk',
    category: 'Banarasi Sarees',
    image: '/media/models/model-wine-banarasi.png',
    modelImage: '/media/models/model-wine-banarasi.png',
    description:
      'Deep wine-maroon silk woven with intricate antique-gold paisleys and a rich zari pallu.',
    featured: true,
    available: true,
    occasion: 'Evening Reception & Wedding',
  },
  {
    id: 'look-coral-bridal',
    name: 'Radiant Coral Red & Gold Bridal Silk',
    category: 'Bridal Silk Sarees',
    image: '/media/models/model-coral-bridal.png',
    modelImage: '/media/models/model-coral-bridal.png',
    description:
      'Vibrant coral-vermilion bridal silk enriched with floral gold vines and traditional temple borders.',
    featured: false,
    available: true,
    occasion: 'Bridal Trousseau',
  },
  {
    id: 'look-fuchsia-festive',
    name: 'Rani Fuchsia Pink & Gold Check Festive Silk',
    category: 'Festive Collection',
    image: '/media/models/model-fuchsia-festive.png',
    modelImage: '/media/models/model-fuchsia-festive.png',
    description:
      'Joyful rani-pink silk checked with golden buttis and finished with an ornate gold-pink zari pallu.',
    featured: false,
    available: true,
    occasion: 'Festivals & Celebrations',
  },
  {
    id: 'look-plum-banarasi',
    name: 'Royal Plum Violet & Gold Banarasi Silk',
    category: 'Banarasi Sarees',
    image: '/media/models/model-plum-banarasi.png',
    modelImage: '/media/models/model-plum-banarasi.png',
    description:
      'Regal plum-violet silk with fine golden brocade medallions and a lustrous antique-gold border.',
    featured: false,
    available: true,
    occasion: 'Receptions & Celebrations',
  },
  {
    id: 'look-lavender-green',
    name: 'Lavender & Parrot Green Temple Festive Silk',
    category: 'Festive Collection',
    image: '/media/models/model-lavender-green.png',
    modelImage: '/media/models/model-lavender-green.png',
    description:
      'Soft pastel-lavender silk body paired with a vibrant parrot-green and gold temple contrast border.',
    featured: false,
    available: true,
    occasion: 'Festivals & Family Gatherings',
  },
  {
    id: 'look-rose-olive',
    name: 'Blush Rose Pink & Olive Gold Festive Silk',
    category: 'Festive Collection',
    image: '/media/models/model-rose-olive.png',
    modelImage: '/media/models/model-rose-olive.png',
    description:
      'Delicate rose-pink floral silk balanced with an olive-green and antique-gold contrast border.',
    featured: false,
    available: true,
    occasion: 'Day Weddings & Festive Occasions',
  },
  {
    id: 'look-aqua-peach',
    name: 'Pastel Peach & Aqua Zari Designer Silk',
    category: 'Designer Sarees',
    image: '/media/models/model-aqua-peach.png',
    modelImage: '/media/models/model-aqua-peach.png',
    description:
      'Contemporary pastel blush-peach silk finished with a cool aqua-silver zari border and pallu.',
    featured: false,
    available: true,
    occasion: 'Sangeet & Evening Gatherings',
  },
];

export interface PickASelectionItem extends SareeProduct {
  titleLine1: string;
  titleLine2: string;
  weaveNote: string;
  cardGradient: string;
  tiltDeg: number;
}

export const PICK_A_SELECTION_ITEMS: PickASelectionItem[] = [
  {
    id: 'pick-pure-kanchipuram-silk',
    name: 'Pure Kanchipuram Silk Saree',
    titleLine1: 'PURE',
    titleLine2: 'KANCHIPURAM',
    weaveNote: 'Pure Mulberry & Zari',
    category: 'Kanchipuram Silk Sarees',
    image: '/media/pick-a-selection/pure-kanchipuram-silk.png',
    modelImage: '/media/pick-a-selection/pure-kanchipuram-silk.png',
    cardGradient: 'linear-gradient(155deg, #F5B41A 0%, #D98A00 100%)',
    tiltDeg: -1.6,
    description:
      'Handwoven pure Kanchipuram mulberry silk in royal crimson-red featuring classic temple borders and luminous gold zari craftsmanship.',
    featured: true,
    available: true,
    occasion: 'Weddings & Muhurtham Ceremonies',
  },
  {
    id: 'pick-silk-tissue',
    name: 'Silk Tissue Saree',
    titleLine1: 'SILK',
    titleLine2: 'TISSUE',
    weaveNote: 'Luminous Zari Weave',
    category: 'Designer Sarees',
    image: '/media/pick-a-selection/silk-tissue.png',
    modelImage: '/media/pick-a-selection/silk-tissue.png',
    cardGradient: 'linear-gradient(155deg, #E31B2D 0%, #9E071B 100%)',
    tiltDeg: 1.3,
    description:
      'Gossamer golden-champagne tissue silk woven with fine metallic zari threads and finished with an understated crimson-gold heirloom border.',
    featured: true,
    available: true,
    occasion: 'Receptions & Evening Galas',
  },
  {
    id: 'pick-9-yard-madisar',
    name: '9-Yard Madisar Saree',
    titleLine1: '9-YARD',
    titleLine2: 'MADISAR',
    weaveNote: 'Traditional 9-Yard Silk',
    category: 'Traditional Silk Sarees',
    image: '/media/pick-a-selection/nine-yard-madisar.png',
    modelImage: '/media/pick-a-selection/nine-yard-madisar.png',
    cardGradient: 'linear-gradient(155deg, #C80D36 0%, #7C051C 100%)',
    tiltDeg: -1.2,
    description:
      'Authentic 9-yard Tamil Madisar silk drape in auspicious turmeric saffron with contrasting deep maroon-crimson korvai zari borders.',
    featured: true,
    available: true,
    occasion: 'Bridal Rituals & Temple Ceremonies',
  },
  {
    id: 'pick-pure-cotton-handloom',
    name: 'Pure Cotton Handloom Saree',
    titleLine1: 'PURE COTTON',
    titleLine2: 'HANDLOOM',
    weaveNote: 'Breathable Loom Craft',
    category: 'Festive Collection',
    image: '/media/pick-a-selection/pure-cotton-handloom.png',
    modelImage: '/media/pick-a-selection/pure-cotton-handloom.png',
    cardGradient: 'linear-gradient(155deg, #0D8B43 0%, #055C2B 100%)',
    tiltDeg: 1.5,
    description:
      'Artisanal mustard-yellow pure handloom cotton accented with crisp brick-red and charcoal temple borders for effortless grace all day.',
    featured: true,
    available: true,
    occasion: 'Festive Mornings & Cultural Celebrations',
  },
  {
    id: 'pick-2-gram-gold-zari',
    name: '2 Gram Gold Zari Silk Saree',
    titleLine1: '2 GRAM GOLD',
    titleLine2: 'ZARI SILK',
    weaveNote: 'Rich Zari Brocade',
    category: 'Bridal Silk Sarees',
    image: '/media/pick-a-selection/two-gram-gold-zari.png',
    modelImage: '/media/pick-a-selection/two-gram-gold-zari.png',
    cardGradient: 'linear-gradient(155deg, #EFA614 0%, #C77400 100%)',
    tiltDeg: -1.4,
    description:
      'Deep bridal maroon silk enriched with 2-gram gold zari floral buttas, wide woven borders, and a gleaming full-zari grand pallu.',
    featured: true,
    available: true,
    occasion: 'Bridal Trousseau & Grand Festivities',
  },
  {
    id: 'pick-vaira-oosi-design',
    name: 'Vaira Oosi Design Saree',
    titleLine1: 'VAIRA OOSI',
    titleLine2: 'DESIGN',
    weaveNote: 'Fine Needle-Stripe Zari',
    category: 'Kanchipuram Silk Sarees',
    image: '/media/pick-a-selection/vaira-oosi-design.png',
    modelImage: '/media/pick-a-selection/vaira-oosi-design.png',
    cardGradient: 'linear-gradient(155deg, #0E6E5E 0%, #07443B 100%)',
    tiltDeg: 1.2,
    description:
      'Classic South Indian Vaira Oosi (needle-stripe) silk featuring rhythmic hairline gold zari lines across kumkum red with a turmeric-yellow korvai border.',
    featured: true,
    available: true,
    occasion: 'Pujas, Weddings & Traditional Occasions',
  },
];

export interface BridalRailItem extends SareeProduct {
  railImage: string;
  weaveTag: string;
}

export const BRIDAL_RAIL_ITEMS: BridalRailItem[] = [
  {
    id: 'rail-indigo-gold',
    name: 'Royal Indigo & Antique Gold Bridal Silk',
    category: 'Kanchipuram Silk Sarees',
    image: '/media/sarees/kanchipuram-indigo-gold.jpg',
    railImage: '/media/bridal-rail/rail-indigo-gold.png',
    weaveTag: 'Antique Zari Lotus Border',
    description:
      'Deep midnight-indigo pure silk woven with botanical gold brocade and an ornate temple-lotus bridal border.',
    featured: true,
    available: true,
    occasion: 'Wedding Reception & Evening Muhurtham',
  },
  {
    id: 'rail-crimson-bridal',
    name: 'Crimson Floral Zari Bridal Silk',
    category: 'Bridal Silk Sarees',
    image: '/media/sarees/bridal-crimson-gold.jpg',
    railImage: '/media/bridal-rail/rail-crimson-bridal.png',
    weaveTag: 'Grand Temple Bridal Weave',
    description:
      'Auspicious bridal crimson silk finished with dense floral gold brocade and wide heirloom zari borders.',
    featured: true,
    available: true,
    occasion: 'Muhurtham & Bridal Entrance',
  },
  {
    id: 'rail-yellow-red',
    name: 'Turmeric Yellow & Maroon Border Bridal Silk',
    category: 'Kanchipuram Silk Sarees',
    image: '/media/sarees/kanchipuram-yellow-red.jpg',
    railImage: '/media/bridal-rail/rail-yellow-red.png',
    weaveTag: 'Traditional Korvai Peacock Zari',
    description:
      'Radiant haldi-gold silk paired with a rich kumkum-maroon peacock motif korvai zari border.',
    featured: true,
    available: true,
    occasion: 'Haldi & Auspicious Bridal Ceremonies',
  },
  {
    id: 'rail-vermilion-zari',
    name: 'Vermilion Red Floral Brocade Bridal Silk',
    category: 'Bridal Silk Sarees',
    image: '/media/sarees/bridal-vermilion-zari.jpg',
    railImage: '/media/bridal-rail/rail-vermilion-zari.png',
    weaveTag: 'Dense Gold Jaal Bridal Silk',
    description:
      'Vibrant vermilion bridal silk draped with luminous floral vines and an iconic sculpted gold zari pallu.',
    featured: true,
    available: true,
    occasion: 'Bridal Trousseau',
  },
  {
    id: 'rail-mango-crimson',
    name: 'Mango Saffron & Crimson Check Bridal Silk',
    category: 'Traditional Silk Sarees',
    image: '/media/sarees/traditional-yellow-crimson.jpg',
    railImage: '/media/bridal-rail/rail-mango-crimson.png',
    weaveTag: 'Saffron & Red Zari Checks',
    description:
      'Glowing saffron-gold pure silk accented with golden geometric checks and a contrasting temple red border.',
    featured: true,
    available: true,
    occasion: 'Bridal Rituals & Temple Vows',
  },
  {
    id: 'rail-wine-banarasi',
    name: 'Wine Maroon & Gold Paisleys Bridal Silk',
    category: 'Banarasi Sarees',
    image: '/media/sarees/banarasi-wine-gold.jpg',
    railImage: '/media/bridal-rail/rail-wine-banarasi.png',
    weaveTag: 'Heirloom Paisley Zari Brocade',
    description:
      'Deep wine-maroon silk woven with antique-gold paisley vines and checked zari temple accents.',
    featured: true,
    available: true,
    occasion: 'Reception & Sangeet',
  },
  {
    id: 'rail-ruby-temple',
    name: 'Ruby Maroon & Gold Temple Bridal Silk',
    category: 'Kanchipuram Silk Sarees',
    image: '/media/sarees/kanchipuram-ruby-gold.jpg',
    railImage: '/media/bridal-rail/rail-ruby-temple.png',
    weaveTag: 'Rich Ruby Floral Brocade',
    description:
      'Classic ruby-maroon bridal silk enriched with fine floral gold motifs and gleaming korvai borders.',
    featured: true,
    available: true,
    occasion: 'Wedding Celebrations',
  },
  {
    id: 'rail-rani-pink',
    name: 'Rani Pink & Golden Butti Bridal Silk',
    category: 'Festive Collection',
    image: '/media/sarees/festive-rani-pink.jpg',
    railImage: '/media/bridal-rail/rail-rani-pink.png',
    weaveTag: 'Peacock Butti Bridal Drape',
    description:
      'Joyful rani-pink pure silk woven with golden floral trails and finished with a luminous bridal border.',
    featured: true,
    available: true,
    occasion: 'Engagement & Bridal Celebrations',
  },
];


