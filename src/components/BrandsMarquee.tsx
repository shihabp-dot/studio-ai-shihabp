import { ALL_BRANDS } from '../data/shopData';

export function BrandsMarquee() {
  const repeated = [...ALL_BRANDS, ...ALL_BRANDS];

  return (
    <section
      id="brands"
      aria-label="Stocked Spare Parts Brands"
      className="scroll-mt-16 relative overflow-hidden bg-[#141010] border-y border-white/8 py-12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[#EF3B45] tracking-wide">
            Brands We Stock
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1">
            Engine, Oil, Brake & Suspension Labels
          </h2>
        </div>
        <p className="text-sm text-white/60">
          {ALL_BRANDS.length} trusted brands available at Branch 1
        </p>
      </div>

      {/* Seamless horizontal brand rail */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#141010] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#141010] to-transparent z-10"
        />

        <div className="flex w-max animate-brand-marquee">
          {repeated.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="px-7 sm:px-10 flex flex-col justify-center border-r border-white/8 min-w-[148px]"
            >
              <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white whitespace-nowrap">
                {brand.name}
              </span>
              <span className="text-xs text-white/50 whitespace-nowrap mt-0.5">
                {brand.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
