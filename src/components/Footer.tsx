import { MapPin, Phone } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';
import { toTelHref } from '../utils/shopLogic';

export function Footer() {
  return (
    <footer className="bg-[#090606] border-t border-white/10 pt-10 pb-20 sm:pb-10 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto md:pr-40 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-2xl font-extrabold tracking-tight text-white">
            Public Spare Parts <span className="text-[#EF3B45]">Br.1</span>
          </p>
          <p className="text-xs text-white/50 mt-1">
            Toyota · Nissan · Mitsubishi · Korea · {SHOP_INFO.arabicName}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-white/65">
          <a href="#brands" className="hover:text-white transition-colors">Brands</a>
          <a href="#sales-team" className="hover:text-white transition-colors">Sales Team</a>
          <a href="#parts" className="hover:text-white transition-colors">Parts</a>
          <a href="#location" className="hover:text-white transition-colors">Location</a>
        </nav>

        <div className="flex flex-wrap items-center gap-4 text-xs text-white/65">
          <a
            href={toTelHref(SHOP_INFO.landline)}
            className="inline-flex items-center gap-1.5 font-mono tabular-nums hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#EF3B45]" aria-hidden="true" />
            {SHOP_INFO.landline}
          </a>
          <a
            href={SHOP_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-[#EF3B45]" aria-hidden="true" />
            Maps
          </a>
        </div>
      </div>
    </footer>
  );
}
