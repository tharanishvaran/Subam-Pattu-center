import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { GALLERY_PHOTOS, SAREE_PRODUCTS } from '../data/catalog';
import type { GalleryPhoto, SareeCategory, SareeProduct } from '../types/saree';

interface SuppliedMediaOverrides {
  heroVideoUrl?: string;
  heroPosterUrl?: string;
  ourStoryImageUrl?: string;
  bridalCampaignImageUrl?: string;
}

interface ShowroomContextValue {
  products: SareeProduct[];
  galleryPhotos: GalleryPhoto[];
  mediaUrls: {
    heroVideoUrl: string;
    heroPosterUrl: string;
    ourStoryImageUrl: string;
    bridalCampaignImageUrl: string;
  };
  whatsappNumber: string;
  setWhatsappNumber: (value: string) => void;
  activeProduct: SareeProduct | null;
  openProductDetail: (product: SareeProduct) => void;
  closeProductDetail: () => void;
  selectedCollectionCategory: 'All' | SareeCategory;
  setSelectedCollectionCategory: (cat: 'All' | SareeCategory) => void;
  jumpToCategory: (cat: 'All' | SareeCategory) => void;
  enquiryPrefill: { category?: SareeCategory; productName?: string; timestamp: number } | null;
  requestEnquiry: (options?: { category?: SareeCategory; productName?: string }) => void;
  isMediaStudioOpen: boolean;
  openMediaStudio: () => void;
  closeMediaStudio: () => void;
  setMediaOverride: (key: keyof SuppliedMediaOverrides, url: string) => void;
  addPreviewProduct: (product: Omit<SareeProduct, 'id'>) => void;
  removePreviewProduct: (id: string) => void;
  addPreviewGalleryPhoto: (photo: Omit<GalleryPhoto, 'id'>) => void;
  removePreviewGalleryPhoto: (id: string) => void;
}

const ShowroomContext = createContext<ShowroomContextValue | null>(null);

export const ShowroomProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [mediaOverrides, setMediaOverrides] = useState<SuppliedMediaOverrides>({});
  const [previewProducts, setPreviewProducts] = useState<SareeProduct[]>([]);
  const [previewGallery, setPreviewGallery] = useState<GalleryPhoto[]>([]);
  const [whatsappNumber, setWhatsappNumber] = useState<string>(
    SITE_CONFIG.whatsappNumber
  );
  const [activeProduct, setActiveProduct] = useState<SareeProduct | null>(null);
  const [selectedCollectionCategory, setSelectedCollectionCategory] = useState<
    'All' | SareeCategory
  >('All');
  const [enquiryPrefill, setEnquiryPrefill] = useState<{
    category?: SareeCategory;
    productName?: string;
    timestamp: number;
  } | null>(null);
  const [isMediaStudioOpen, setIsMediaStudioOpen] = useState(false);

  const products = useMemo(
    () => [...SAREE_PRODUCTS, ...previewProducts],
    [previewProducts]
  );

  const galleryPhotos = useMemo(() => {
    const productDerived: GalleryPhoto[] = previewProducts.map((p, idx) => ({
      id: `preview-gal-${p.id}`,
      src: p.image,
      alt: `${p.name} — ${p.category}`,
      category: p.category,
      aspect: idx % 3 === 0 ? 'tall' : idx % 2 === 0 ? 'portrait' : 'landscape',
    }));
    return [...GALLERY_PHOTOS, ...previewGallery, ...productDerived];
  }, [previewGallery, previewProducts]);

  const mediaUrls = useMemo(
    () => ({
      heroVideoUrl: mediaOverrides.heroVideoUrl || SITE_CONFIG.media.heroVideoUrl,
      heroPosterUrl:
        mediaOverrides.heroPosterUrl || SITE_CONFIG.media.heroPosterUrl,
      ourStoryImageUrl:
        mediaOverrides.ourStoryImageUrl || SITE_CONFIG.media.ourStoryImageUrl,
      bridalCampaignImageUrl:
        mediaOverrides.bridalCampaignImageUrl ||
        SITE_CONFIG.media.bridalCampaignImageUrl,
    }),
    [mediaOverrides]
  );

  const openProductDetail = useCallback((product: SareeProduct) => {
    setActiveProduct(product);
  }, []);

  const closeProductDetail = useCallback(() => {
    setActiveProduct(null);
  }, []);

  const jumpToCategory = useCallback((cat: 'All' | SareeCategory) => {
    setSelectedCollectionCategory(cat);
    const el = document.getElementById('collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const requestEnquiry = useCallback(
    (options?: { category?: SareeCategory; productName?: string }) => {
      setActiveProduct(null);
      setEnquiryPrefill({
        category: options?.category,
        productName: options?.productName,
        timestamp: Date.now(),
      });
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    []
  );

  const setMediaOverride = useCallback(
    (key: keyof SuppliedMediaOverrides, url: string) => {
      setMediaOverrides((prev) => ({ ...prev, [key]: url }));
    },
    []
  );

  const addPreviewProduct = useCallback((product: Omit<SareeProduct, 'id'>) => {
    setPreviewProducts((prev) => [
      ...prev,
      {
        ...product,
        id: `supplied-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      },
    ]);
  }, []);

  const removePreviewProduct = useCallback((id: string) => {
    setPreviewProducts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addPreviewGalleryPhoto = useCallback(
    (photo: Omit<GalleryPhoto, 'id'>) => {
      setPreviewGallery((prev) => [
        ...prev,
        {
          ...photo,
          id: `gal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        },
      ]);
    },
    []
  );

  const removePreviewGalleryPhoto = useCallback((id: string) => {
    setPreviewGallery((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const value: ShowroomContextValue = {
    products,
    galleryPhotos,
    mediaUrls,
    whatsappNumber,
    setWhatsappNumber,
    activeProduct,
    openProductDetail,
    closeProductDetail,
    selectedCollectionCategory,
    setSelectedCollectionCategory,
    jumpToCategory,
    enquiryPrefill,
    requestEnquiry,
    isMediaStudioOpen,
    openMediaStudio: () => setIsMediaStudioOpen(true),
    closeMediaStudio: () => setIsMediaStudioOpen(false),
    setMediaOverride,
    addPreviewProduct,
    removePreviewProduct,
    addPreviewGalleryPhoto,
    removePreviewGalleryPhoto,
  };

  return (
    <ShowroomContext.Provider value={value}>
      {children}
    </ShowroomContext.Provider>
  );
};

export function useShowroom(): ShowroomContextValue {
  const ctx = useContext(ShowroomContext);
  if (!ctx) {
    throw new Error('useShowroom must be used inside ShowroomProvider');
  }
  return ctx;
}
