import { CheckCircle2, XCircle, Smartphone, Monitor, ArrowDown, ShoppingBag } from 'lucide-react';

export function WebsiteTypesComparison() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
        <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 text-xs font-mono mb-2">
          <Monitor className="h-4 w-4" /> Business Website
        </div>
        <h5 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
          Informational & Lead Generation
        </h5>
        <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
          <li>• Introduces company credibility, services, team, and portfolio.</li>
          <li>• Main conversion goal: enquiries, bookings, calls, or quote forms.</li>
          <li>• Typical examples: dental clinic, law firm, university, renovation agency.</li>
        </ul>
      </div>
      <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
        <div className="flex items-center gap-2 text-violet-600 dark:text-violet-400 text-xs font-mono mb-2">
          <ShoppingBag className="h-4 w-4" /> E-commerce Website
        </div>
        <h5 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
          Direct Online Storefront
        </h5>
        <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
          <li>• Includes product catalogs, filters, cart, inventory, and checkout.</li>
          <li>• Main conversion goal: completed paid orders and repeat purchases.</li>
          <li>• Typical examples: apparel store, skincare brand, electronics shop.</li>
        </ul>
      </div>
    </div>
  );
}

export function WebsiteLandingAnatomy() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-700/70 bg-slate-50 dark:bg-[#131F38] p-5 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700/70 pb-3">
            <span className="font-display font-bold text-xs text-slate-900 dark:text-white">Brand Logo</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">Minimal nav (no clutter)</span>
          </div>
          <div className="space-y-2">
            <div className="text-[11px] font-mono text-cyan-600 dark:text-cyan-400">1. Value Proposition Headline</div>
            <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white leading-snug">
              Learn Practical Excel & Data Skills in 4 Weekends
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Live Diploma-friendly workshops with hands-on business templates and verified certificates.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white">
              2. Reserve My Free Intro Seat
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">3. No card required</span>
          </div>
          <div className="pt-3 border-t border-slate-200 dark:border-slate-700/70 text-[11px] text-slate-600 dark:text-slate-300">
            4. Social Proof: “Rated 4.8/5 by 620 past workshop participants · Sample testimonial”
          </div>
        </div>
        <div className="lg:col-span-5 space-y-3 text-xs text-slate-600 dark:text-slate-300">
          {[
            ['1. Clear Headline', 'Explains the outcome within 3 seconds of arriving.'],
            ['2. Focused Primary CTA', 'Outcome-driven action button standing out immediately.'],
            ['3. Friction Reducer', 'Short reassuring note removing hesitation to click.'],
            ['4. Trust & Proof', 'Reviews, guarantees, or numbers reinforcing credibility.'],
          ].map(([t, d]) => (
            <div key={t} className="pb-2.5 border-b border-slate-100 dark:border-[#1D2B44] last:border-0">
              <div className="font-semibold text-slate-900 dark:text-white">{t}</div>
              <div className="text-slate-600 dark:text-slate-400 mt-0.5">{d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function WebsiteConversionFunnel() {
  const steps = [
    { label: 'Land on Product Page', count: '10,000', rate: '100%' },
    { label: 'Add Item to Cart', count: '1,400', rate: '14.0%' },
    { label: 'Begin Checkout', count: '620', rate: '6.2%' },
    { label: 'Complete Payment', count: '320', rate: '3.2%' },
  ];
  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-3">
        Illustrative Example · Sample E-commerce Conversion Funnel
      </div>
      <div className="space-y-2.5">
        {steps.map((s, idx) => (
          <div key={s.label}>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-medium text-slate-900 dark:text-white">{s.label}</span>
              <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                {s.count} visitors · {s.rate}
              </span>
            </div>
            <div className="h-3 rounded-full bg-slate-100 dark:bg-[#17253D] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED]"
                style={{ width: idx === 0 ? '100%' : idx === 1 ? '46%' : idx === 2 ? '26%' : '14%' }}
              />
            </div>
            {idx < steps.length - 1 && (
              <div className="flex justify-center py-0.5 text-slate-400">
                <ArrowDown className="h-3 w-3" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function WebsiteMobileComparison() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-xl border border-rose-300/40 dark:border-rose-500/30 bg-rose-50/40 dark:bg-rose-500/5 p-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-rose-700 dark:text-rose-400 mb-3">
          <XCircle className="h-4 w-4" /> Non-Mobile Friendly (Poor UX)
        </div>
        <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
          <li>• Tiny desktop text requiring constant pinch-to-zoom.</li>
          <li>• Links packed tightly so thumbs tap the wrong button.</li>
          <li>• Heavy 8MB hero photo delays loading beyond 6 seconds.</li>
        </ul>
      </div>
      <div className="rounded-xl border border-emerald-300/40 dark:border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-500/5 p-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-3">
          <Smartphone className="h-4 w-4" /> Mobile-Friendly (High Conversion)
        </div>
        <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
          <li>• Crisp 15–16px single-column text sized for easy scanning.</li>
          <li>• Spacious 44px+ touch targets for effortless thumb taps.</li>
          <li>• Compressed WebP/JPG photos loading smoothly in ~2 seconds.</li>
        </ul>
      </div>
    </div>
  );
}

export function VisualColorPsychology() {
  const colors = [
    { name: 'Blue & Navy', hex: '#2563EB', emotion: 'Trust, calm, professionalism', sector: 'Finance, Tech, Education' },
    { name: 'Purple & Indigo', hex: '#7C3AED', emotion: 'Creativity, wisdom, premium', sector: 'Beauty, SaaS, Learning' },
    { name: 'Emerald Green', hex: '#059669', emotion: 'Growth, nature, wellness', sector: 'Health, Eco, Organic Food' },
    { name: 'Amber & Orange', hex: '#D97706', emotion: 'Warmth, energy, urgency', sector: 'Food, Retail Offers, Youth' },
    { name: 'Crimson Red', hex: '#DC2626', emotion: 'Excitement, appetite, alerts', sector: 'Fast Food, Flash Sales' },
    { name: 'Charcoal & White', hex: '#334155', emotion: 'Elegance, restraint, clarity', sector: 'Luxury, Fashion, Hardware' },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {colors.map((c) => (
        <div key={c.name} className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-4 flex items-start gap-3">
          <div className="h-10 w-10 rounded-lg shrink-0" style={{ backgroundColor: c.hex }} />
          <div>
            <div className="font-display font-bold text-sm text-slate-900 dark:text-white">{c.name}</div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{c.emotion}</div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1">{c.sector}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function VisualTypographyPairing() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
        <div className="text-[11px] font-mono text-blue-600 dark:text-blue-400 mb-2">Modern Tech / EdTech</div>
        <div className="font-display font-bold text-lg text-slate-900 dark:text-white">Plus Jakarta Sans</div>
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
          Clean geometric headings paired with highly readable DM Sans body paragraphs.
        </p>
      </div>
      <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
        <div className="text-[11px] font-mono text-fuchsia-600 dark:text-fuchsia-400 mb-2">Editorial / Luxury</div>
        <div className="font-serif font-bold text-lg text-slate-900 dark:text-white">Classic Serif Display</div>
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
          Signals timeless craft and heritage when paired with calm, generous whitespace.
        </p>
      </div>
      <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
        <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 mb-2">Data & Specifications</div>
        <div className="font-mono font-semibold text-lg text-slate-900 dark:text-white tabular-nums">IBM Plex Mono</div>
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
          Aligns prices, percentages, and analytics tables vertically without jitter.
        </p>
      </div>
    </div>
  );
}

export function VisualBeforeAfter() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-xl border border-rose-300/40 dark:border-rose-500/30 bg-white dark:bg-[#0E172A] p-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-rose-600 dark:text-rose-400 mb-3">
          <XCircle className="h-4 w-4" /> Before: Cluttered Ad Design
        </div>
        <div className="rounded-lg bg-yellow-300 p-4 text-center text-red-700">
          <p className="font-bold text-xs tracking-widest uppercase">HUGE MEGA SALE NOW!!!</p>
          <p className="text-[11px] mt-1 font-semibold underline">CALL 012-3456789 · DM US · WHATSAPP · CHECK BIO · HURRY LIMITED STOCK</p>
          <p className="text-[10px] mt-2 text-purple-900">Competes for attention with harsh colors, tiny text, zero whitespace, and 4 different CTAs.</p>
        </div>
      </div>

      <div className="rounded-xl border border-emerald-300/40 dark:border-emerald-500/30 bg-white dark:bg-[#0E172A] p-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-3">
          <CheckCircle2 className="h-4 w-4" /> After: Focused Visual Hierarchy
        </div>
        <div className="rounded-lg bg-[#0F1B33] p-5 text-white">
          <p className="text-[11px] font-mono text-blue-300 mb-1">Back-to-Campus Offer</p>
          <p className="font-display font-bold text-base leading-snug mb-1.5">25% Off Study Backpacks</p>
          <p className="text-xs text-slate-300 mb-3">Water-resistant fabric with padded 15" laptop sleeve.</p>
          <span className="inline-block rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white">
            Shop Collection
          </span>
        </div>
      </div>
    </div>
  );
}

export function VisualStoryboard() {
  const frames = [
    { frame: 'Frame 1 · 0–2s', title: 'Pattern-Interrupt Hook', desc: 'Spill water onto backpack fabric; water beads off immediately.' },
    { frame: 'Frame 2 · 2–6s', title: 'Relatable Problem', desc: 'Quick caption: “Tired of soggy textbooks after sudden rain?”' },
    { frame: 'Frame 3 · 6–12s', title: 'Product Proof', desc: 'Close-up zipper seal, padded laptop slot, and comfortable fit.' },
    { frame: 'Frame 4 · 12–15s', title: 'Clear CTA', desc: 'Clean brand logo + “Tap link for 25% student bundle.”' },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {frames.map((f) => (
        <div key={f.frame} className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-4 flex flex-col">
          <div className="text-[11px] font-mono text-fuchsia-600 dark:text-fuchsia-400 mb-2">{f.frame}</div>
          <div className="h-16 rounded-lg bg-gradient-to-br from-[#131F38] to-[#261B47] mb-3 flex items-center justify-center text-[11px] text-slate-300 font-medium px-2 text-center">
            {f.title}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{f.desc}</p>
        </div>
      ))}
    </div>
  );
}
