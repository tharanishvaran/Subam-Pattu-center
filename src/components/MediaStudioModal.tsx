import React, { useState } from 'react';
import { Film, ImagePlus, Trash2, X } from 'lucide-react';
import { SAREE_CATEGORIES } from '../data/catalog';
import { useShowroom } from '../context/ShowroomContext';
import type { SareeCategory } from '../types/saree';

/**
 * Local Media Preview Studio: allows the showroom owner to load their supplied
 * hero video, editorial photos, and saree product photographs in-session
 * without fabricating fake inventory or stock images.
 */
export const MediaStudioModal: React.FC = () => {
  const {
    isMediaStudioOpen,
    closeMediaStudio,
    setMediaOverride,
    addPreviewProduct,
    products,
    removePreviewProduct,
    addPreviewGalleryPhoto,
    whatsappNumber,
    setWhatsappNumber,
  } = useShowroom();

  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState<SareeCategory>(SAREE_CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [featured, setFeatured] = useState(true);
  const [productImageUrl, setProductImageUrl] = useState('');
  const [formMsg, setFormMsg] = useState('');

  if (!isMediaStudioOpen) return null;

  const handleVideoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setMediaOverride('heroVideoUrl', url);
    setFormMsg(`Loaded hero video: ${file.name}`);
  };

  const handleSingleImageOverride = (
    key: 'heroPosterUrl' | 'ourStoryImageUrl' | 'bridalCampaignImageUrl',
    label: string
  ) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setMediaOverride(key, url);
    setFormMsg(`Loaded ${label}: ${file.name}`);
  };

  const handleProductFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProductImageUrl(URL.createObjectURL(file));
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productImageUrl || !productName.trim()) {
      setFormMsg('Please select a saree photograph and enter a saree name.');
      return;
    }
    addPreviewProduct({
      name: productName.trim(),
      category,
      image: productImageUrl,
      description:
        description.trim() ||
        `${category} presented by Subam Pattu Center, Siruvanthadu.`,
      price: price.trim() || undefined,
      featured,
      available: true,
    });
    setProductName('');
    setDescription('');
    setPrice('');
    setProductImageUrl('');
    setFormMsg('Supplied saree added to the showroom preview.');
  };

  const handleBatchGalleryFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    files.forEach((file, idx) => {
      addPreviewGalleryPhoto({
        src: URL.createObjectURL(file),
        alt: file.name.replace(/\.[^.]+$/, ''),
        category: 'Showroom',
        aspect: idx % 3 === 0 ? 'tall' : idx % 2 === 0 ? 'portrait' : 'landscape',
      });
    });
    if (files.length > 0) {
      setFormMsg(`Added ${files.length} photo(s) to the Gallery.`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[85] bg-[#211A18]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Showroom Media Studio"
      onClick={closeMediaStudio}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F8F3E9] text-[#211A18] border border-[#D6B66D]/60 p-6 sm:p-8 space-y-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D6B66D]/35">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#651B2B]">
              Supplied Asset Loader
            </p>
            <h2 className="font-display text-3xl text-[#541321]">
              Showroom Media Studio
            </h2>
            <p className="mt-1 text-xs text-[#211A18]/75">
              Preview your actual opening video and saree photographs live in
              the browser, or place files inside{' '}
              <code className="text-[#541321]">public/media/</code> and{' '}
              <code className="text-[#541321]">src/data/catalog.ts</code> for
              permanent hosting.
            </p>
          </div>
          <button
            type="button"
            onClick={closeMediaStudio}
            className="p-2 border border-[#541321]/30 text-[#541321] hover:bg-[#541321] hover:text-[#F8F3E9] transition-colors cursor-pointer"
            aria-label="Close Media Studio"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {formMsg && (
          <div className="p-3 bg-[#F4EBDD] border border-[#D6B66D] text-xs text-[#541321]">
            {formMsg}
          </div>
        )}

        {/* Section 1: Hero Video & Editorial Plates */}
        <div className="space-y-4">
          <h3 className="font-display text-2xl text-[#541321]">
            1. Hero Video &amp; Editorial Photography
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex items-center gap-3 p-4 border border-[#D6B66D]/50 bg-[#F4EBDD]/60 hover:border-[#541321] cursor-pointer">
              <Film className="w-5 h-5 text-[#541321] shrink-0" />
              <div className="text-xs">
                <p className="font-medium text-[#541321]">
                  Homepage Opening Video (.mp4 / .webm)
                </p>
                <p className="text-[#211A18]/65">
                  Replaces /media/hero-showroom.mp4
                </p>
              </div>
              <input
                type="file"
                accept="video/*"
                onChange={handleVideoFile}
                className="hidden"
              />
            </label>

            <label className="flex items-center gap-3 p-4 border border-[#D6B66D]/50 bg-[#F4EBDD]/60 hover:border-[#541321] cursor-pointer">
              <ImagePlus className="w-5 h-5 text-[#541321] shrink-0" />
              <div className="text-xs">
                <p className="font-medium text-[#541321]">Hero Poster Image</p>
                <p className="text-[#211A18]/65">
                  Mobile autoplay fallback poster
                </p>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleSingleImageOverride(
                  'heroPosterUrl',
                  'Hero Poster'
                )}
                className="hidden"
              />
            </label>

            <label className="flex items-center gap-3 p-4 border border-[#D6B66D]/50 bg-[#F4EBDD]/60 hover:border-[#541321] cursor-pointer">
              <ImagePlus className="w-5 h-5 text-[#541321] shrink-0" />
              <div className="text-xs">
                <p className="font-medium text-[#541321]">Our Story Image</p>
                <p className="text-[#211A18]/65">
                  Showroom portrait for Our Story
                </p>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleSingleImageOverride(
                  'ourStoryImageUrl',
                  'Our Story image'
                )}
                className="hidden"
              />
            </label>

            <label className="flex items-center gap-3 p-4 border border-[#D6B66D]/50 bg-[#F4EBDD]/60 hover:border-[#541321] cursor-pointer">
              <ImagePlus className="w-5 h-5 text-[#541321] shrink-0" />
              <div className="text-xs">
                <p className="font-medium text-[#541321]">
                  Bridal Campaign Image
                </p>
                <p className="text-[#211A18]/65">
                  Full-width Bridal showcase visual
                </p>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleSingleImageOverride(
                  'bridalCampaignImageUrl',
                  'Bridal Campaign image'
                )}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Section 2: Add Saree Product */}
        <form
          onSubmit={handleAddProduct}
          className="space-y-4 pt-4 border-t border-[#D6B66D]/30"
        >
          <h3 className="font-display text-2xl text-[#541321]">
            2. Add Supplied Saree Product
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Saree Name (e.g. Royal Maroon Kanchipuram Silk)"
              className="px-3.5 py-2.5 bg-[#F4EBDD]/60 border border-[#D6B66D]/50 text-sm"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as SareeCategory)}
              className="px-3.5 py-2.5 bg-[#F4EBDD]/60 border border-[#D6B66D]/50 text-sm"
            >
              {SAREE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Optional Price (leave blank for Enquiry)"
              className="px-3.5 py-2.5 bg-[#F4EBDD]/60 border border-[#D6B66D]/50 text-sm"
            />
            <label className="flex items-center justify-between px-3.5 py-2.5 bg-[#F4EBDD]/60 border border-[#D6B66D]/50 text-sm cursor-pointer">
              <span>
                {productImageUrl ? 'Photo Selected' : 'Choose Saree Photo *'}
              </span>
              <ImagePlus className="w-4 h-4 text-[#541321]" />
              <input
                type="file"
                accept="image/*"
                onChange={handleProductFile}
                className="hidden"
              />
            </label>
          </div>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief editorial description..."
            className="w-full px-3.5 py-2.5 bg-[#F4EBDD]/60 border border-[#D6B66D]/50 text-sm"
          />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2 text-xs text-[#211A18]">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
              />
              Mark as Featured in Signature Collection
            </label>
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#541321] text-[#F8F3E9] hover:bg-[#651B2B] text-xs uppercase tracking-[0.2em] cursor-pointer"
            >
              Add to Showroom Preview
            </button>
          </div>
        </form>

        {/* Loaded Preview Products List */}
        {products.length > 0 && (
          <div className="space-y-2 pt-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#651B2B]">
              Loaded Sarees ({products.length})
            </p>
            <div className="space-y-2">
              {products.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-2.5 bg-[#F4EBDD] border border-[#D6B66D]/40 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-12 object-cover"
                    />
                    <div>
                      <p className="font-medium text-[#541321]">{item.name}</p>
                      <p className="text-[#211A18]/65">{item.category}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removePreviewProduct(item.id)}
                    className="p-1.5 text-[#651B2B] hover:text-[#541321] cursor-pointer"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 3: Batch Gallery & WhatsApp Confirmation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#D6B66D]/30">
          <div className="space-y-2">
            <h3 className="font-display text-xl text-[#541321]">
              3. Batch Gallery Photos
            </h3>
            <label className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#541321]/40 text-xs uppercase tracking-[0.18em] text-[#541321] hover:border-[#541321] cursor-pointer">
              <ImagePlus className="w-4 h-4" />
              Select Multiple Photos
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleBatchGalleryFiles}
                className="hidden"
              />
            </label>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-xl text-[#541321]">
              4. Confirmed WhatsApp Number
            </h3>
            <input
              type="text"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="e.g. 919994310863 (leave blank if unconfirmed)"
              className="w-full px-3.5 py-2 bg-[#F4EBDD]/60 border border-[#D6B66D]/50 text-xs"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
