export type SareeCategory =
  | 'Kanchipuram Silk Sarees'
  | 'Bridal Silk Sarees'
  | 'Banarasi Sarees'
  | 'Traditional Silk Sarees'
  | 'Designer Sarees'
  | 'Festive Collection';

export interface SareeProduct {
  id: string;
  name: string;
  category: SareeCategory;
  image: string;
  /** Optional model-draped portrait for the Try the Look runway */
  modelImage?: string;
  /** Optional borderless transparent PNG cutout for the white runway */
  runwayCutout?: string;
  description: string;
  /** Optional price — only rendered when explicitly provided */
  price?: string;
  featured?: boolean;
  available: boolean;
  occasion?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  category: SareeCategory | 'Showroom' | 'Bridal';
  aspect?: 'portrait' | 'landscape' | 'tall';
}

export interface HorizontalShowcaseChapter {
  id: string;
  indexLabel: string;
  layoutVariant: 'bridal' | 'traditional' | 'wedding' | 'festive';
  category: SareeCategory;
  title: string;
  subtitle: string;
  description: string;
  motifLabel: string;
  accentTone: 'maroon' | 'burgundy' | 'charcoal' | 'ivory';
}

export interface EnquiryPayload {
  customerName: string;
  phoneNumber: string;
  email: string;
  sareeCategory: string;
  message: string;
  productName?: string;
}
