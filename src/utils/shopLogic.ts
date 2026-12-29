import type { PartCategory, PartCategoryId, VehicleMake } from '../data/shopData';

/**
 * Strips non-digits and normalizes UAE phone numbers for tel: / wa.me links.
 * Accepts formats like "0521483700", "589371182", "56 374 0709", "+971529092126", "025554809".
 */
export function normalizeUaeDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('971')) {
    return digits;
  }
  if (digits.startsWith('0')) {
    return `971${digits.slice(1)}`;
  }
  if (digits.length === 9 && digits.startsWith('5')) {
    return `971${digits}`;
  }
  return digits;
}

export function toTelHref(raw: string): string {
  const normalized = normalizeUaeDigits(raw);
  return normalized ? `tel:+${normalized}` : '#';
}

export function toWhatsAppHref(raw: string, message?: string): string {
  const normalized = normalizeUaeDigits(raw);
  if (!normalized) return '#';
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${normalized}${query}`;
}

/**
 * Builds a static asset URL that works on localhost AND GitHub Pages subpaths
 * when `base: './'` is set in vite.config.ts.
 */
export function resolveAssetUrl(relativePath: string, baseUrl = './'): string {
  const cleanRel = relativePath.replace(/^\/+/, '');
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${cleanBase}${cleanRel}`;
}

export interface PartFilterOptions {
  category: PartCategoryId | 'all';
  vehicle: VehicleMake | 'all';
  query: string;
}

export function filterParts(
  categories: PartCategory[],
  options: PartFilterOptions
): PartCategory[] {
  const q = options.query.trim().toLowerCase();

  return categories.filter((cat) => {
    if (options.category !== 'all' && cat.id !== options.category) {
      return false;
    }

    if (options.vehicle !== 'all' && !cat.vehicles.includes(options.vehicle)) {
      return false;
    }

    if (!q) {
      return true;
    }

    const haystack = [
      cat.title,
      cat.subtitle,
      cat.summary,
      cat.highlight,
      ...cat.brands,
      ...cat.items,
      ...cat.vehicles,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

export function getNextIndex(current: number, length: number): number {
  if (length <= 0) return 0;
  return (current + 1) % length;
}

export function getPrevIndex(current: number, length: number): number {
  if (length <= 0) return 0;
  return (current - 1 + length) % length;
}

export function resolveSwipeAction(
  startX: number,
  endX: number,
  thresholdPx = 42
): 'next' | 'prev' | null {
  const delta = endX - startX;
  if (Math.abs(delta) < thresholdPx) return null;
  return delta < 0 ? 'next' : 'prev';
}
