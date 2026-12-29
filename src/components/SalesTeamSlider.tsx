import { useState, useRef, useEffect, type TouchEvent } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  UserRound,
} from 'lucide-react';
import { SALES_STAFF, SHOP_INFO } from '../data/shopData';
import {
  getNextIndex,
  getPrevIndex,
  resolveAssetUrl,
  resolveSwipeAction,
  toTelHref,
  toWhatsAppHref,
} from '../utils/shopLogic';

export function SalesTeamSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isPaused, setIsPaused] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const activePerson = SALES_STAFF[activeIndex];

  const selectIndex = (index: number) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? 'next' : 'prev');
    setActiveIndex(index);
  };

  const handleNext = () => {
    setDirection('next');
    setActiveIndex((prev) => getNextIndex(prev, SALES_STAFF.length));
  };

  const handlePrev = () => {
    setDirection('prev');
    setActiveIndex((prev) => getPrevIndex(prev, SALES_STAFF.length));
  };

  // Gentle auto-slide when user isn't interacting
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setDirection('next');
      setActiveIndex((prev) => getNextIndex(prev, SALES_STAFF.length));
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const action = resolveSwipeAction(touchStartX.current, endX);
    touchStartX.current = null;
    if (action === 'next') handleNext();
    if (action === 'prev') handlePrev();
  };

  const handleCopyPhone = async (id: string, displayPhone: string) => {
    try {
      await navigator.clipboard.writeText(displayPhone.replace(/\s+/g, ''));
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts — keep UI safe
    }
  };

  const showPhoto =
    Boolean(activePerson.photoFile) && !failedPhotos[activePerson.id];

  return (
    <section
      id="sales-team"
      aria-label="Contact Sales Team"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="scroll-mt-16 relative overflow-hidden py-14 sm:py-16 px-5 sm:px-8 bg-gradient-to-br from-[#6E0E14] via-[#A6141E] to-[#4B080C]"
    >
      {/* Architectural Grid & Animated Crimson Aura */}
      <div className="absolute inset-0 bg-red-blueprint pointer-events-none" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 w-[520px] h-[520px] rounded-full bg-[#EF3B45]/30 blur-[110px] animate-aura-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-[460px] h-[460px] rounded-full bg-[#2B0709]/60 blur-[100px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Highlighted Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-sm font-semibold text-white/85 mb-1">
              Direct Contact · Branch 1 Sales Desk
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[0.96] text-balance">
              Contact Our Sales Person
            </h2>
            <p className="text-sm sm:text-base text-white/80 mt-2 max-w-xl">
              Tap any sales representative below to view their photo, direct phone number, WhatsApp chat, and email.
            </p>
          </div>

          {/* Slide Navigation Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-sm text-white/80 tabular-nums mr-1">
              {String(activeIndex + 1).padStart(2, '0')} / {String(SALES_STAFF.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous sales person"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/12 hover:bg-white/25 border border-white/25 text-white transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next sales person"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/12 hover:bg-white/25 border border-white/25 text-white transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick-Select Staff Rail (Touch-Friendly Mobile Slider) */}
        <div
          role="tablist"
          aria-label="Select a sales representative"
          className="flex md:grid md:grid-cols-6 gap-3 overflow-x-auto no-scrollbar pb-2 mb-5 snap-x snap-mandatory"
        >
          {SALES_STAFF.map((person, index) => {
            const isActive = index === activeIndex;
            const thumbValid =
              Boolean(person.photoFile) && !failedPhotos[person.id];

            return (
              <button
                key={person.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectIndex(index)}
                className={`snap-start shrink-0 min-w-[138px] md:min-w-0 flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-white ${
                  isActive
                    ? 'bg-white text-[#1A0608] border-white shadow-xl shadow-black/25 -translate-y-0.5'
                    : 'bg-[#2B0709]/55 text-white border-white/20 hover:bg-[#2B0709]/80 hover:border-white/40'
                }`}
              >
                {/* Small Portrait or Blank Slot */}
                <div
                  className={`w-11 h-11 rounded-lg overflow-hidden shrink-0 flex items-center justify-center ${
                    isActive
                      ? 'bg-[#F2E9E9]'
                      : 'bg-white/10'
                  }`}
                >
                  {thumbValid && person.photoFile ? (
                    <img
                      src={resolveAssetUrl(person.photoFile, import.meta.env.BASE_URL)}
                      alt={person.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedPhotos((prev) => ({ ...prev, [person.id]: true }))
                      }
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <UserRound
                      className={`w-5 h-5 ${isActive ? 'text-[#871219]/60' : 'text-white/45'}`}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg font-bold leading-none truncate">
                    {person.name.split(' ').slice(-1)[0]}
                  </p>
                  <p
                    className={`text-[11px] mt-1 font-mono tabular-nums truncate ${
                      isActive ? 'text-[#871219]' : 'text-white/65'
                    }`}
                  >
                    {person.phoneDisplay.replace(/\s+/g, '')}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Spotlight Contact Slide */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          data-testid="active-sales-slide"
          data-active-staff={activePerson.id}
          className="relative rounded-2xl overflow-hidden bg-[#140A0B] border border-white/20 shadow-2xl shadow-black/40"
        >
          {/* Animated Auto-Advance Progress Line */}
          {!isPaused && (
            <div className="absolute top-0 inset-x-0 h-[3px] bg-white/10 z-20" aria-hidden="true">
              <div
                key={`progress-${activePerson.id}`}
                className="h-full bg-[#EF3B45] animate-slide-progress"
              />
            </div>
          )}

          <div
            key={`${activePerson.id}-${direction}`}
            className={`grid grid-cols-1 lg:grid-cols-12 items-stretch ${
              direction === 'next' ? 'animate-slide-right' : 'animate-slide-left'
            }`}
          >
            {/* Portrait Column (or clean blank slot for staff without photo) */}
            <div className="lg:col-span-5 relative min-h-[320px] sm:min-h-[380px] lg:min-h-[420px] bg-gradient-to-br from-[#2B0709] via-[#1C0E0F] to-[#12090A] overflow-hidden">
              {showPhoto && activePerson.photoFile ? (
                <>
                  <img
                    src={resolveAssetUrl(activePerson.photoFile, import.meta.env.BASE_URL)}
                    alt={`${activePerson.name} — Sales Representative at Public Spare Parts Br.1`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedPhotos((prev) => ({
                        ...prev,
                        [activePerson.id]: true,
                      }))
                    }
                    className="w-full h-full object-cover object-top absolute inset-0 animate-portrait-reveal"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#140A0B] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#140A0B]/90"
                  />
                </>
              ) : (
                /* Intentional Blank Frame for Staff Without Photo */
                <div
                  data-testid="blank-photo-slot"
                  className="absolute inset-0 flex flex-col items-center justify-center p-8 pb-24 lg:pb-8 text-center"
                >
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl border border-dashed border-white/20 bg-white/[0.03] flex items-center justify-center mb-3">
                    <UserRound
                      className="w-12 h-12 text-white/25"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs tracking-wide text-white/40">
                    Photo not added yet
                  </p>
                </div>
              )}

              {/* Subtle Bottom Name Overlay on Mobile */}
              <div className="lg:hidden absolute bottom-4 left-5 right-5 z-10">
                <p className="text-xs text-[#FCA5A5] font-medium">
                  {activePerson.role}
                </p>
                <h3 className="font-display text-4xl font-extrabold text-white tracking-tight leading-none mt-1">
                  {activePerson.name}
                </h3>
              </div>
            </div>

            {/* Contact Details Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="hidden lg:block">
                  <p className="text-sm font-medium text-[#EF3B45] mb-2">
                    {activePerson.role} · {SHOP_INFO.fullName}
                  </p>
                  <h3 className="font-display text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-[0.95]">
                    {activePerson.name}
                  </h3>
                </div>

                <p className="text-sm text-white/65 lg:mt-4">
                  {activePerson.specialty}
                </p>

                {/* Highlighted Phone Display */}
                <div className="mt-6 lg:mt-8 p-5 rounded-xl bg-[#D61F29]/18 border border-[#EF3B45]/40">
                  <p className="text-xs text-white/65 mb-1">Direct Mobile Number</p>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={toTelHref(activePerson.phoneRaw)}
                      className="font-mono text-2xl sm:text-3xl font-semibold text-white tracking-tight tabular-nums hover:text-[#FCA5A5] transition-colors"
                    >
                      {activePerson.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyPhone(activePerson.id, activePerson.phoneDisplay)
                      }
                      aria-label={`Copy phone number for ${activePerson.name}`}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-white"
                    >
                      {copiedId === activePerson.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#86EFAC]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Email & Website details */}
                <div className="mt-6 divide-y divide-white/10 border-t border-white/10">
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <span className="text-xs text-white/50 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#EF3B45]" aria-hidden="true" />
                      Email
                    </span>
                    {activePerson.email ? (
                      <a
                        href={`mailto:${activePerson.email}`}
                        className="text-sm font-medium text-white hover:text-[#FCA5A5] transition-colors truncate"
                      >
                        {activePerson.email}
                      </a>
                    ) : (
                      <span className="text-sm text-white/40">Not provided</span>
                    )}
                  </div>

                  {activePerson.website && (
                    <div className="py-3.5 flex items-center justify-between gap-4">
                      <span className="text-xs text-white/50 flex items-center gap-2">
                        <Globe className="w-4 h-4 text-[#EF3B45]" aria-hidden="true" />
                        Website
                      </span>
                      <a
                        href={activePerson.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-white underline decoration-[#EF3B45] underline-offset-4 hover:text-[#FCA5A5] transition-colors truncate"
                      >
                        {activePerson.website.replace(/^https?:\/\//, '')}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Primary Direct Contact Buttons */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={toTelHref(activePerson.phoneRaw)}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-xl bg-[#D61F29] hover:bg-[#B21720] text-white font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 btn-crimson-sheen focus-visible:outline-2 focus-visible:outline-white"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href={toWhatsAppHref(
                    activePerson.phoneRaw,
                    `Hello ${activePerson.name}, I am inquiring about spare parts at Public Spare Parts Br.1.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-xl bg-white hover:bg-[#FAF8F7]/90 text-[#1A0608] font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#EF3B45]"
                >
                  <MessageCircle className="w-5 h-5 text-[#16A34A]" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
