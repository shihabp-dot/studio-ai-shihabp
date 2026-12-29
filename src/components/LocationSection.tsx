import { useState } from 'react';
import { ExternalLink, MapPin, Phone, MessageCircle } from 'lucide-react';
import { SHOP_INFO, SHOP_PHOTOS } from '../data/shopData';
import { resolveAssetUrl, toTelHref, toWhatsAppHref } from '../utils/shopLogic';

export function LocationSection() {
  const [selectedPhoto, setSelectedPhoto] = useState(0);

  return (
    <section
      id="location"
      aria-label="Shop Location and Photos"
      className="scroll-mt-16 bg-[#0C0909] py-20 sm:py-24 px-5 sm:px-8 border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Shop Branch Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#EF3B45] mb-2">
                Visit Branch 1
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[0.98] text-balance">
                {SHOP_INFO.fullName}
              </h2>
              <p dir="rtl" className="text-lg font-semibold text-white/75 mt-2">
                {SHOP_INFO.arabicName}
              </p>
              <p className="text-base text-white/70 leading-relaxed mt-5">
                Walk in for counter pickup or call our Branch 1 desks for part availability, oil grades, engine full kits, brake pads, shock absorbers, and batteries.
              </p>

              {/* Main Shop Phone Numbers */}
              <div className="mt-8 space-y-4 border-y border-white/10 py-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-white/55">Shop Landline</span>
                  <a
                    href={toTelHref(SHOP_INFO.landline)}
                    className="font-mono text-lg font-semibold text-white hover:text-[#EF3B45] transition-colors tabular-nums"
                  >
                    {SHOP_INFO.landline}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-white/55">Shop Mobile</span>
                  <a
                    href={toTelHref(SHOP_INFO.mobile)}
                    className="font-mono text-lg font-semibold text-white hover:text-[#EF3B45] transition-colors tabular-nums"
                  >
                    {SHOP_INFO.mobile}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-white/55">Vehicles Supported</span>
                  <span className="text-sm font-medium text-white text-right">
                    Toyota · Nissan · Mitsubishi · Korea
                  </span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={SHOP_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-lg bg-[#D61F29] hover:bg-[#B21720] text-white font-semibold text-sm transition-colors btn-crimson-sheen focus-visible:outline-2 focus-visible:outline-white"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                Open Google Maps
                <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </a>
              <a
                href={toWhatsAppHref(
                  SHOP_INFO.mobile,
                  'Hello Public Spare Parts Br.1, I need a spare part quote.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-lg bg-[#191313] hover:bg-[#241B1B] border border-white/15 text-white font-semibold text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#EF3B45]"
              >
                <MessageCircle className="w-4 h-4 text-[#22C55E]" aria-hidden="true" />
                Shop WhatsApp
              </a>
            </div>
            <div className="mt-3">
              <a
                href={toTelHref(SHOP_INFO.landline)}
                className="inline-flex items-center gap-2 text-xs text-white/60 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#EF3B45]" aria-hidden="true" />
                Direct landline: {SHOP_INFO.landline}
              </a>
            </div>
          </div>

          {/* Right: Interactive Shop Photos Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex-1 flex flex-col rounded-xl overflow-hidden bg-[#141010] border border-white/10">
              <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] overflow-hidden">
                <img
                  key={SHOP_PHOTOS[selectedPhoto].id}
                  src={resolveAssetUrl(
                    SHOP_PHOTOS[selectedPhoto].file,
                    import.meta.env.BASE_URL
                  )}
                  alt={SHOP_PHOTOS[selectedPhoto].alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top absolute inset-0 animate-portrait-reveal"
                />
              </div>
              <div className="px-4 sm:px-5 py-3 bg-[#191313] border-t border-white/10 flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-white truncate">
                  {SHOP_PHOTOS[selectedPhoto].caption}
                </p>
                <span className="font-mono text-xs text-white/50 tabular-nums shrink-0">
                  {String(selectedPhoto + 1).padStart(2, '0')} / {String(SHOP_PHOTOS.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Thumbnail switcher */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {SHOP_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedPhoto(idx)}
                  aria-label={`View shop photo ${idx + 1}: ${photo.caption}`}
                  aria-pressed={idx === selectedPhoto}
                  className={`relative aspect-[4/3] rounded-lg overflow-hidden border transition-all focus-visible:outline-2 focus-visible:outline-[#EF3B45] ${
                    idx === selectedPhoto
                      ? 'border-[#EF3B45] ring-1 ring-[#EF3B45] opacity-100'
                      : 'border-white/10 opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={resolveAssetUrl(photo.file, import.meta.env.BASE_URL)}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
