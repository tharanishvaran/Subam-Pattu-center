export interface PhoneContact {
  display: string;
  tel: string;
}

export interface SiteConfig {
  brandName: string;
  brandShortTop: string;
  brandShortBottom: string;
  tagline: string;
  heroSupportingText: string;
  proprietor: string;
  leader: string;
  location: string;
  shortLocation: string;
  sundayShopNote: string;
  email: string;
  phones: PhoneContact[];
  /**
   * WhatsApp enquiry number in international format without '+' (e.g. '919994310863').
   * Leave empty until the showroom confirms which phone number is WhatsApp-enabled.
   * WhatsApp buttons remain hidden until this field is populated.
   */
  whatsappNumber: string;
  /**
   * Optional Google Maps embed URL & external map link.
   * Leave empty until the exact showroom Google Maps link/coordinates are provided.
   */
  googleMapsEmbedUrl: string;
  googleMapsLinkUrl: string;
  media: {
    /** Actual supplied homepage opening video path */
    heroVideoUrl: string;
    /** Poster displayed if autoplay fails on mobile or while loading */
    heroPosterUrl: string;
    /** Supplied showroom image for "Our Story" section */
    ourStoryImageUrl: string;
    /** Supplied bridal campaign image for "Bridal Collection" section */
    bridalCampaignImageUrl: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'SUBAM PATTU CENTER',
  brandShortTop: 'SUBAM',
  brandShortBottom: 'PATTU CENTER',
  tagline: 'Where Tradition Meets Timeless Elegance',
  heroSupportingText:
    'Discover the beauty of Indian silk, crafted for your most treasured moments.',
  proprietor: 'V. Kaliyaperumal',
  leader: 'S.K.M. Murugan',
  location:
    'No 1/214, Bazzar St, Near Vinayagar Temple, Siruvanthadu, Viluppuram, Mokshakulam, Tamil Nadu 605105',
  shortLocation: 'Siruvanthadu, Tamil Nadu, India.',
  sundayShopNote: 'Open All Days Including Sunday',
  email: 'ranganathan2680@gmail.com',
  phones: [
    { display: '97882 17121', tel: '+919788217121' },
    { display: '98949 96092', tel: '+919894996092' },
    { display: '99943 10863', tel: '+919994310863' },
  ],
  whatsappNumber: '',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Subam%20Pattu%20Center%2C%20No%201%2F214%2C%20Bazzar%20St%2C%20Near%20Vinayagar%20Temple%2C%20Siruvanthadu%2C%20Viluppuram%2C%20Mokshakulam%2C%20Tamil%20Nadu%20605105&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleMapsLinkUrl:
    'https://www.google.com/maps/search/?api=1&query=Subam%20Pattu%20Center%2C%20No%201%2F214%2C%20Bazzar%20St%2C%20Near%20Vinayagar%20Temple%2C%20Siruvanthadu%2C%20Viluppuram%2C%20Mokshakulam%2C%20Tamil%20Nadu%20605105',
  media: {
    heroVideoUrl: '/media/subam-hero-page.mp4',
    heroPosterUrl: '/media/hero-poster.jpg',
    ourStoryImageUrl: '/media/our-story.jpg',
    bridalCampaignImageUrl: '/media/bridal-campaign.jpg',
  },
};

export function buildWhatsAppUrl(
  whatsappNumber: string,
  message: string
): string | null {
  const sanitized = whatsappNumber.replace(/\D/g, '');
  if (!sanitized) return null;
  return `https://wa.me/${sanitized}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(params: {
  subject: string;
  body: string;
}): string {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    params.subject
  )}&body=${encodeURIComponent(params.body)}`;
}
