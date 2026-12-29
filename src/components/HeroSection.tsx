import { useEffect, useState } from 'react';
import { ArrowDownRight, MapPin, Phone, Users } from 'lucide-react';
import { SHOP_INFO, SHOP_PHOTOS } from '../data/shopData';
import { resolveAssetUrl, toTelHref } from '../utils/shopLogic';
import { GearEmblem } from './GearEmblem';

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SHOP_PHOTOS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      aria-label="Public Spare Parts Branch 1 Showcase"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#0C0909]"
    >
      {/* Animated Shop Photo Background Slideshow */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {SHOP_PHOTOS.map((photo, index) => {
          const isActive = index === activeSlide;
          return (
            <div
              key={photo.id}
              className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={resolveAssetUrl(photo.file, import.meta.env.BASE_URL)}
                alt=""
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover object-center ${photo.animationClass}`}
              />
            </div>
          );
        })}

        {/* Measured Crimson & Obsidian Scrim for strong readability */}
        <div className="absolute inset-0 z-20 bg-gradient-to-b from-[#0C0909]/82 via-[#1A0608]/68 to-[#0C0909]/96" />
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#3D070B]/70 via-transparent to-[#0C0909]/70" />
        <div className="absolute inset-x-0 bottom-0 h-40 z-20 bg-gradient-to-t from-[#0C0909] to-transparent" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-30 flex-1 flex items-center pt-28 pb-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto w-full">
          <div className="max-w-4xl">
            {/* Branch Kicker — unboxed metadata */}
            <div className="animate-title-rise flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-white/85 mb-5">
              <GearEmblem className="w-6 h-6 text-[#EF3B45] animate-gear-slow shrink-0" />
              <span>Branch One</span>
              <span className="text-white/40" aria-hidden="true">·</span>
              <span dir="rtl" className="text-white/90 font-semibold">
                {SHOP_INFO.arabicName}
              </span>
              <span className="text-white/40" aria-hidden="true">·</span>
              <span className="text-white/75">UAE</span>
            </div>

            {/* Animated Title Name with Crimson Metallic Shimmer */}
            <h1 className="animate-title-rise-delay-1 font-display font-extrabold tracking-tight leading-[0.94] text-[clamp(3.2rem,9.2vw,6.8rem)] text-balance">
              <span className="block title-crimson-shimmer">
                Public Spare Parts
              </span>
              <span className="inline-flex items-baseline gap-3 text-[#EF3B45] mt-1">
                <span>Branch 1</span>
              </span>
            </h1>

            {/* Animated Crimson Highlight Line */}
            <div className="relative h-[3px] w-48 sm:w-64 bg-white/15 overflow-hidden rounded-full my-7">
              <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#EF3B45] to-transparent animate-line-glow" />
            </div>

            <p className="animate-title-rise-delay-2 text-base sm:text-xl text-white/85 leading-relaxed max-w-2xl">
              {SHOP_INFO.tagline}
            </p>

            {/* Vehicles inline metadata (zero pill clutter) */}
            <div className="animate-title-rise-delay-2 mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold tracking-wide text-white/75">
              {SHOP_INFO.vehicles.map((make, idx) => (
                <span key={make} className="inline-flex items-center gap-3">
                  <span className="text-white">{make}</span>
                  {idx < SHOP_INFO.vehicles.length - 1 && (
                    <span className="text-[#EF3B45]" aria-hidden="true">/</span>
                  )}
                </span>
              ))}
              <span className="text-white/40" aria-hidden="true">·</span>
              <span className="text-white/80 font-normal">Duplicate & Aftermarket Sales</span>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="animate-title-rise-delay-2 mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href="#sales-team"
                className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 rounded-lg bg-[#D61F29] hover:bg-[#B21720] text-white font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 btn-crimson-sheen focus-visible:outline-2 focus-visible:outline-white"
              >
                <Users className="w-5 h-5" aria-hidden="true" />
                Contact Sales Team
              </a>
              <a
                href="#parts"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded-lg bg-white/10 hover:bg-white/18 text-white font-semibold text-base border border-white/20 backdrop-blur-sm transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#EF3B45]"
              >
                Browse Parts & Brands
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Shop Contact & Slideshow Indicator Strip */}
      <div className="relative z-30 border-t border-white/12 bg-[#0C0909]/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:pr-44 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Quick Direct Contact Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <a
              href={toTelHref(SHOP_INFO.landline)}
              className="inline-flex items-center gap-2 text-white/90 hover:text-[#EF3B45] transition-colors font-mono tabular-nums whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#EF3B45]" aria-hidden="true" />
              <span>{SHOP_INFO.landline}</span>
            </a>
            <a
              href={toTelHref(SHOP_INFO.mobile)}
              className="inline-flex items-center gap-2 text-white/90 hover:text-[#EF3B45] transition-colors font-mono tabular-nums whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#EF3B45]" aria-hidden="true" />
              <span>{SHOP_INFO.mobile}</span>
            </a>
            <a
              href={SHOP_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white/85 hover:text-white transition-colors whitespace-nowrap underline decoration-[#EF3B45]/70 underline-offset-4"
            >
              <MapPin className="w-4 h-4 text-[#EF3B45]" aria-hidden="true" />
              <span>Open Shop Location</span>
            </a>
          </div>

          {/* Background Photo Switcher Controls */}
          <div className="flex items-center gap-2.5 pr-14 md:pr-0">
            <span className="text-xs text-white/60 hidden sm:inline whitespace-nowrap truncate max-w-[180px]">
              {SHOP_PHOTOS[activeSlide].caption}
            </span>
            <div className="flex items-center gap-1.5" role="group" aria-label="Shop background photo selector">
              {SHOP_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Show shop background photo ${idx + 1}`}
                  aria-pressed={idx === activeSlide}
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-white ${
                    idx === activeSlide
                      ? 'w-7 bg-[#EF3B45]'
                      : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
