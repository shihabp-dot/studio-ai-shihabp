export type VehicleMake = 'Toyota' | 'Nissan' | 'Mitsubishi' | 'Korea';

export type PartCategoryId =
  | 'engine'
  | 'oil'
  | 'coolant'
  | 'brakes'
  | 'shocks'
  | 'batteries';

export interface ShopPhoto {
  id: string;
  file: string;
  alt: string;
  caption: string;
  animationClass: 'bg-ken-burns-a' | 'bg-ken-burns-b' | 'bg-ken-burns-c';
}

export interface PartCategory {
  id: PartCategoryId;
  title: string;
  subtitle: string;
  summary: string;
  brands: string[];
  items: string[];
  vehicles: VehicleMake[];
  highlight: string;
}

export interface SalesPerson {
  id: string;
  name: string;
  role: string;
  phoneRaw: string;
  phoneDisplay: string;
  email: string | null;
  website: string | null;
  photoFile: string | null;
  specialty: string;
}

export const SHOP_INFO = {
  name: 'Public Spare Parts',
  branch: 'Br.1',
  fullName: 'Public Spare Parts Br.1',
  arabicName: 'الجمهور لقطع الغيار',
  tagline: 'All kinds of spare parts for Toyota, Nissan, Mitsubishi & Korean vehicles — genuine-grade and duplicate replacement supply.',
  mapsUrl: 'https://maps.app.goo.gl/QejgSirF8yRDbBW19',
  landline: '025554809',
  mobile: '+971529092126',
  bgmFile: 'assets/aistudio/bgm_6f00e799.mp3',
  vehicles: ['Toyota', 'Nissan', 'Mitsubishi', 'Korea'] as VehicleMake[],
} as const;

export const SHOP_PHOTOS: ShopPhoto[] = [
  {
    id: 'shop-6',
    file: 'assets/aistudio/SHOPPHOTOS__6__06d5da41.jpg',
    alt: 'Public Spare Parts Branch 1 full exterior corner building view',
    caption: 'Corner Storefront · Wide Exterior View',
    animationClass: 'bg-ken-burns-a',
  },
  {
    id: 'shop-1',
    file: 'assets/aistudio/SHOPPHOTOS__1__54583f0f.jpg',
    alt: 'Public Spare Parts storefront with Toyota and Nissan signage',
    caption: 'Main Entrance · Customer Parking Front',
    animationClass: 'bg-ken-burns-b',
  },
  {
    id: 'shop-3',
    file: 'assets/aistudio/SHOPPHOTOS__3__6cbb21c2.jpg',
    alt: 'Public Spare Parts red gear logo and Arabic storefront signage',
    caption: 'Public Spares Red Emblem · Store Signage',
    animationClass: 'bg-ken-burns-c',
  },
  {
    id: 'shop-5',
    file: 'assets/aistudio/SHOPPHOTOS__5__e04b3b53.jpg',
    alt: 'Public Spare Parts shop with delivery motorcycles out front',
    caption: 'Dispatch Front · Express Delivery Fleet',
    animationClass: 'bg-ken-burns-a',
  },
  {
    id: 'shop-4',
    file: 'assets/aistudio/SHOPPHOTOS__4__76fc4814.jpg',
    alt: 'Mitsubishi, Nissan, Toyota, Kia, and Isuzu display windows at Public Spare Parts',
    caption: 'Showroom Glass · Oils, Parts & Filters',
    animationClass: 'bg-ken-burns-b',
  },
  {
    id: 'shop-2',
    file: 'assets/aistudio/SHOPPHOTOS__2__dbfb4d80.jpg',
    alt: 'Side entrance showing Hyundai and Mazda parts counter window',
    caption: 'Branch 1 · Korean & Japanese Counter',
    animationClass: 'bg-ken-burns-c',
  },
];

export const PART_CATEGORIES: PartCategory[] = [
  {
    id: 'engine',
    title: 'Engine Parts & Full Kits',
    subtitle: 'Pistons · Rings · Valves · Overhaul Kits',
    summary:
      'Complete duplicate and OEM-spec engine overhaul components including pistons, piston ring sets, valves, guides, gaskets, and engine full kits.',
    brands: ['Teikin', 'Art', 'Eristic', 'Top', 'Guide', 'Rocky'],
    items: ['Engine Piston', 'Piston Ring Set', 'Engine Full Kit', 'Rocky Valve', 'Valve Guide', 'Gasket Kit'],
    vehicles: ['Toyota', 'Nissan', 'Mitsubishi', 'Korea'],
    highlight: 'Rocky Valve Brand',
  },
  {
    id: 'oil',
    title: 'Engine Oil (All Grades)',
    subtitle: 'Synthetic · Semi-Synthetic · Mineral',
    summary:
      'Full range of viscosity grades stocked for petrol, diesel, SUV, and commercial fleet engines from trusted global and UAE lubricants.',
    brands: ['Castrol', 'ADNOC', 'Total', 'Shell'],
    items: ['5W-30 / 5W-40 Full Synthetic', '10W-30 / 10W-40', '15W-40 / 20W-50', 'Diesel & Petrol Grades'],
    vehicles: ['Toyota', 'Nissan', 'Mitsubishi', 'Korea'],
    highlight: 'All Oil Grades Stocked',
  },
  {
    id: 'coolant',
    title: 'Radiator Coolant',
    subtitle: 'Long-Life · Heavy Duty Protection',
    summary:
      'Engine cooling and anti-corrosion formulas engineered for extreme Gulf heat conditions across sedans, pickups, and 4x4s.',
    brands: ['ACDelco', 'ProGuard'],
    items: ['Red & Green Long-Life Coolant', 'Premixed 50/50 Formula', 'Concentrate Coolant'],
    vehicles: ['Toyota', 'Nissan', 'Mitsubishi', 'Korea'],
    highlight: 'ACDelco & ProGuard',
  },
  {
    id: 'brakes',
    title: 'Brake Pads',
    subtitle: 'Front & Rear · Low-Dust Friction',
    summary:
      'Reliable duplicate and Japanese-grade replacement brake pads built for crisp stopping power, quiet operation, and long rotor life.',
    brands: ['MK', 'FBL', 'Mintayi', 'Kanso'],
    items: ['Front Brake Pad Set', 'Rear Brake Pad Set', 'Commercial & 4x4 Pads'],
    vehicles: ['Toyota', 'Nissan', 'Mitsubishi', 'Korea'],
    highlight: 'MK · FBL · Mintayi · Kanso',
  },
  {
    id: 'shocks',
    title: 'Shock Absorbers',
    subtitle: 'Gas & Hydraulic Suspension',
    summary:
      'Heavy-duty front and rear shock absorbers restoring factory ride comfort, load stability, and cornering control.',
    brands: ['KYB', 'PowerTech', 'FIX'],
    items: ['Front Shock Absorbers', 'Rear Shock Absorbers', 'Gas Struts & Dampers'],
    vehicles: ['Toyota', 'Nissan', 'Mitsubishi', 'Korea'],
    highlight: 'KYB · PowerTech · FIX',
  },
  {
    id: 'batteries',
    title: 'Automotive Batteries',
    subtitle: 'Maintenance-Free · Starting Power',
    summary:
      'High-cranking maintenance-free batteries for Japanese and Korean passenger cars, SUVs, pickups, and delivery vans.',
    brands: ['Multiple Brands Stocked'],
    items: ['Sedan & Compact Sizes', 'SUV & 4x4 Heavy-Duty', 'Commercial & Van Sizes'],
    vehicles: ['Toyota', 'Nissan', 'Mitsubishi', 'Korea'],
    highlight: 'Ready for Pickup',
  },
];

export const ALL_BRANDS: { name: string; category: string }[] = [
  { name: 'Teikin', category: 'Engine Pistons' },
  { name: 'Art', category: 'Engine Pistons' },
  { name: 'Eristic', category: 'Gaskets & Kits' },
  { name: 'Top', category: 'Engine Parts' },
  { name: 'Guide', category: 'Engine Parts' },
  { name: 'Rocky', category: 'Valve Brand' },
  { name: 'Castrol', category: 'Engine Oil' },
  { name: 'ADNOC', category: 'Engine Oil' },
  { name: 'Total', category: 'Engine Oil' },
  { name: 'Shell', category: 'Engine Oil' },
  { name: 'ACDelco', category: 'Coolant' },
  { name: 'ProGuard', category: 'Coolant' },
  { name: 'MK', category: 'Brake Pads' },
  { name: 'FBL', category: 'Brake Pads' },
  { name: 'Mintayi', category: 'Brake Pads' },
  { name: 'Kanso', category: 'Brake Pads' },
  { name: 'KYB', category: 'Shock Absorbers' },
  { name: 'PowerTech', category: 'Shock Absorbers' },
  { name: 'FIX', category: 'Shock Absorbers' },
];

export const SALES_STAFF: SalesPerson[] = [
  {
    id: 'muhammed-shihab',
    name: 'MUHAMMED SHIHAB',
    role: 'Sales Representative',
    phoneRaw: '0521483700',
    phoneDisplay: '052 148 3700',
    email: 'shihabahlan@icloud.com',
    website: 'https://shihabp-dot.github.io/shihabp',
    photoFile: 'assets/aistudio/SHIHAB_40844b45.jpeg',
    specialty: 'Toyota · Nissan · Mitsubishi · Korea',
  },
  {
    id: 'shaheem',
    name: 'SHAHEEM',
    role: 'Sales Representative',
    phoneRaw: '589371182',
    phoneDisplay: '058 937 1182',
    email: null,
    website: null,
    photoFile: 'assets/aistudio/SHAHEEM_5eb445b7.jpeg',
    specialty: 'Engine Parts · Oils · Brakes',
  },
  {
    id: 'esmat',
    name: 'ESMAT',
    role: 'Sales Representative',
    phoneRaw: '56 374 0709',
    phoneDisplay: '056 374 0709',
    email: null,
    website: null,
    photoFile: 'assets/aistudio/ESMAT_069a5521.jpeg',
    specialty: 'Full Kits · Pistons · Valves',
  },
  {
    id: 'nasrudheen',
    name: 'NASRUDHEEN',
    role: 'Sales Representative',
    phoneRaw: '55 790 6713',
    phoneDisplay: '055 790 6713',
    email: null,
    website: null,
    photoFile: null,
    specialty: 'Shock Absorbers · Suspension',
  },
  {
    id: 'anzar',
    name: 'ANZAR',
    role: 'Sales Representative',
    phoneRaw: '50 824 3258',
    phoneDisplay: '050 824 3258',
    email: null,
    website: null,
    photoFile: null,
    specialty: 'Coolants · Batteries · Filters',
  },
  {
    id: 'sultan',
    name: 'SULTAN',
    role: 'Sales Representative',
    phoneRaw: '54 798 2596',
    phoneDisplay: '054 798 2596',
    email: null,
    website: null,
    photoFile: 'assets/aistudio/SULTAN_dbadf5b7.jpeg',
    specialty: 'All Vehicle Parts · Inquiries',
  },
];
