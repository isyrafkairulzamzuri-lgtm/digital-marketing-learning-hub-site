import { Heart, MessageCircle, Bookmark, Share2, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';

export function SocialPlatformMatrix() {
  const platforms = [
    { name: 'Facebook', intent: 'Community & Local', formats: 'Groups, Events, Marketplace, Ads', bestFor: 'SMEs, families, local services' },
    { name: 'Instagram', intent: 'Visual Discovery', formats: 'Reels, Carousels, Stories, Shop', bestFor: 'Fashion, food, beauty, lifestyle' },
    { name: 'TikTok', intent: 'Entertainment & Trends', formats: '15–60s vertical video, LIVE', bestFor: 'Gen Z, rapid viral reach, demos' },
    { name: 'YouTube', intent: 'Search & Deep Learning', formats: 'Tutorials, Reviews, Shorts', bestFor: 'Education, tech, trust building' },
    { name: 'LinkedIn', intent: 'Career & B2B', formats: 'Articles, Carousels, Case Studies', bestFor: 'B2B software, hiring, consultants' },
    { name: 'X', intent: 'Real-Time News', formats: 'Short updates, threads, support', bestFor: 'Tech, media, live event updates' },
    { name: 'Pinterest', intent: 'Planning & Inspiration', formats: 'Saveable visual Pins, Idea Pins', bestFor: 'Home decor, weddings, recipes' },
  ];

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A]">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 dark:border-[#23334F] bg-slate-50 dark:bg-[#131F38] text-xs font-semibold text-slate-600 dark:text-slate-300">
            <th className="py-3 px-4">Platform</th>
            <th className="py-3 px-4">User Intent</th>
            <th className="py-3 px-4">Top Formats</th>
            <th className="py-3 px-4">Best-Fit Businesses</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200/80 dark:divide-[#1D2B44]">
          {platforms.map((p) => (
            <tr key={p.name} className="hover:bg-slate-50/70 dark:hover:bg-[#131F38]/60 transition-colors">
              <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">{p.name}</td>
              <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{p.intent}</td>
              <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{p.formats}</td>
              <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{p.bestFor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SocialPostMockups() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Instagram */}
      <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] overflow-hidden">
        <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-slate-100 dark:border-[#1D2B44]">
          <div>
            <div className="text-xs font-semibold text-slate-900 dark:text-white">@kopisenja.my</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Instagram Carousel</div>
          </div>
          <span className="text-[11px] font-mono text-slate-400">1/5</span>
        </div>
        <div className="aspect-[4/3] bg-gradient-to-br from-[#172554] via-[#1E3A8A] to-[#4C1D95] p-5 flex flex-col justify-end text-white">
          <p className="text-[11px] uppercase tracking-wider text-blue-200 mb-1">Swipe Guide</p>
          <p className="font-display font-bold text-base leading-snug">3 Cold Brew Mistakes Beginners Make</p>
        </div>
        <div className="px-3.5 py-3">
          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 mb-2">
            <Heart className="h-4 w-4" />
            <MessageCircle className="h-4 w-4" />
            <Share2 className="h-4 w-4" />
            <Bookmark className="h-4 w-4 ml-auto" />
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Save this quick checklist before brewing tomorrow morning. Full starter beans link in bio.
          </p>
        </div>
      </div>

      {/* TikTok */}
      <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] overflow-hidden">
        <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-slate-100 dark:border-[#1D2B44]">
          <div>
            <div className="text-xs font-semibold text-slate-900 dark:text-white">@kopisenja.my</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">TikTok 15s Hook Video</div>
          </div>
          <span className="text-[11px] font-mono text-slate-400">0:15</span>
        </div>
        <div className="aspect-[4/3] bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#1E1B4B] p-5 flex flex-col justify-between text-white relative">
          <div className="text-[11px] font-mono text-cyan-300">00:00–00:02 Hook Frame</div>
          <div>
            <p className="font-display font-bold text-base leading-snug mb-1.5">
              “Stop paying RM18 for watery iced coffee!”
            </p>
            <p className="text-xs text-slate-300">Show pour-over ice ratio + natural sound ASMR.</p>
          </div>
        </div>
        <div className="px-3.5 py-3">
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Fast-paced vertical video showing real barista preparation. Designed to earn replays and comments.
          </p>
        </div>
      </div>

      {/* Facebook */}
      <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] overflow-hidden">
        <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-slate-100 dark:border-[#1D2B44]">
          <div>
            <div className="text-xs font-semibold text-slate-900 dark:text-white">Kopi Senja Subang</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Facebook Local Post</div>
          </div>
          <span className="text-[11px] font-mono text-slate-400">Local</span>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-[#131F38] border-b border-slate-100 dark:border-[#1D2B44] aspect-[4/3] flex flex-col justify-center">
          <p className="font-display font-semibold text-sm text-slate-900 dark:text-white mb-2">
            Weekend Student Combo · SS15 Branch
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 mb-3 leading-relaxed">
            Show your Diploma student card every Friday–Sunday (10am–6pm) for 1 Iced Latte + Butter Croissant at RM12.90.
          </p>
          <div className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-medium text-white">
            Get Directions <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </div>
        <div className="px-3.5 py-3">
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Practical details (hours, branch, offer) ideal for local sharing inside community Groups.
          </p>
        </div>
      </div>
    </div>
  );
}

export function SocialOrganicVsPaid() {
  const rows = [
    { factor: 'Media Cost', organic: 'Free to post (time & production effort)', paid: 'Budget-based ad auction spend' },
    { factor: 'Speed of Reach', organic: 'Gradual compounding growth', paid: 'Immediate visibility within hours' },
    { factor: 'Audience Targeting', organic: 'Limited mostly to followers & algorithm', paid: 'Precise age, city, interest & retargeting' },
    { factor: 'Credibility', organic: 'High perceived authenticity & trust', paid: 'Labeled “Sponsored”; needs strong proof' },
    { factor: 'Best Use Case', organic: 'Community nurturing & message testing', paid: 'Launches, promos, lead gen & scaling winners' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
        <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          Organic Social Marketing
        </h4>
        <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
          {rows.map((r) => (
            <li key={r.factor} className="pb-2 border-b border-slate-100 dark:border-[#1D2B44] last:border-0 last:pb-0">
              <span className="font-semibold text-slate-900 dark:text-slate-100">{r.factor}: </span>
              {r.organic}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
        <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <ArrowRight className="h-4 w-4 text-blue-500" />
          Paid Social Advertising
        </h4>
        <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
          {rows.map((r) => (
            <li key={r.factor} className="pb-2 border-b border-slate-100 dark:border-[#1D2B44] last:border-0 last:pb-0">
              <span className="font-semibold text-slate-900 dark:text-slate-100">{r.factor}: </span>
              {r.paid}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SocialCampaignFlow() {
  const steps = [
    { n: '01', title: 'SMART Goal', desc: 'Single measurable target & deadline' },
    { n: '02', title: 'Audience', desc: 'Persona, pain points & platforms' },
    { n: '03', title: 'Core Offer', desc: 'Hook, value angle & clear CTA' },
    { n: '04', title: 'Creative Plan', desc: 'Posts, Reels, Stories & ad variants' },
    { n: '05', title: 'Launch & Test', desc: 'Monitor first 72 hours & refine' },
    { n: '06', title: 'Report & Learn', desc: 'Review CTR, CPA, ROAS & takeaways' },
  ];
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {steps.map((s) => (
        <div key={s.n} className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-4">
          <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">{s.n}</span>
          <h5 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-1">{s.title}</h5>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{s.desc}</p>
        </div>
      ))}
    </div>
  );
}

export function ContentTypesGrid() {
  const items = [
    { title: 'Blog Articles', stage: 'TOFU / SEO', note: 'Captures Google search demand and answers detailed reader questions.' },
    { title: 'Short & Long Videos', stage: 'TOFU / MOFU', note: 'Builds rapid emotional trust through demonstrations and tutorials.' },
    { title: 'Infographics', stage: 'TOFU', note: 'Simplifies data and processes into saveable, shareable graphics.' },
    { title: 'Podcasts', stage: 'MOFU', note: 'Deepens brand affinity with busy commuters and loyal listeners.' },
    { title: 'E-books & Guides', stage: 'MOFU Lead Magnet', note: 'Structured high-value PDFs exchanged for email subscriptions.' },
    { title: 'Social Media Posts', stage: 'All Stages', note: 'Drives daily conversation, cultural relevance, and community proof.' },
    { title: 'Email Newsletters', stage: 'MOFU / BOFU', note: 'Direct owned channel nurturing leads toward repeat orders.' },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {items.map((item) => (
        <div key={item.title} className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-4">
          <div className="text-[11px] font-mono text-violet-600 dark:text-violet-400 mb-1">{item.stage}</div>
          <h5 className="font-display font-bold text-sm text-slate-900 dark:text-white">{item.title}</h5>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">{item.note}</p>
        </div>
      ))}
    </div>
  );
}

export function ContentCalendarSample() {
  const entries = [
    { day: 'Mon · Week 1', channel: 'Blog + LinkedIn', format: 'How-to Guide', topic: '5 Budgeting Tips for First-Year Students', stage: 'TOFU' },
    { day: 'Wed · Week 1', channel: 'Instagram', format: '5-Slide Carousel', topic: 'Beginner Skincare Routine Checklist', stage: 'TOFU' },
    { day: 'Fri · Week 1', channel: 'TikTok', format: '30s Behind Scenes', topic: 'Packing Morning Orders Fast', stage: 'MOFU' },
    { day: 'Tue · Week 2', channel: 'Email Newsletter', format: 'Curated Digest', topic: 'Student Stories + Free Template PDF', stage: 'MOFU' },
    { day: 'Thu · Week 2', channel: 'YouTube Shorts', format: 'Customer Review', topic: 'Honest 30-Day Product Verdict', stage: 'BOFU' },
    { day: 'Sat · Week 2', channel: 'IG Stories + FB', format: 'Promo & Poll', topic: 'Weekend Bundle · Limited 50 Sets', stage: 'BOFU' },
  ];
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A]">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-slate-200 dark:border-[#23334F] bg-slate-50 dark:bg-[#131F38] text-slate-600 dark:text-slate-300 font-semibold">
            <th className="py-3 px-4">Schedule</th>
            <th className="py-3 px-4">Channel</th>
            <th className="py-3 px-4">Format</th>
            <th className="py-3 px-4">Sample Topic</th>
            <th className="py-3 px-4">Stage</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-[#1D2B44]">
          {entries.map((row) => (
            <tr key={row.day}>
              <td className="py-3 px-4 font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap">{row.day}</td>
              <td className="py-3 px-4 text-slate-900 dark:text-white font-medium whitespace-nowrap">{row.channel}</td>
              <td className="py-3 px-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">{row.format}</td>
              <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{row.topic}</td>
              <td className="py-3 px-4 font-mono text-violet-600 dark:text-violet-400 whitespace-nowrap">{row.stage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ContentFunnelDiagram() {
  const stages = [
    {
      label: 'TOFU · Awareness',
      width: 'w-full',
      bg: 'bg-blue-600/15 dark:bg-blue-500/20 border-blue-400/30',
      goal: 'Educate & attract strangers discovering a problem.',
      formats: 'Blog guides · TikTok tips · Infographics',
    },
    {
      label: 'MOFU · Consideration',
      width: 'w-full md:w-[82%] mx-auto',
      bg: 'bg-violet-600/15 dark:bg-violet-500/20 border-violet-400/30',
      goal: 'Build trust & compare potential solutions.',
      formats: 'Webinars · E-books · Email series · Tutorials',
    },
    {
      label: 'BOFU · Decision',
      width: 'w-full md:w-[64%] mx-auto',
      bg: 'bg-emerald-600/15 dark:bg-emerald-500/20 border-emerald-400/30',
      goal: 'Convert warm prospects into confident buyers.',
      formats: 'Case studies · Free demos · Customer reviews · Offers',
    },
  ];
  return (
    <div className="space-y-3 rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
      {stages.map((s) => (
        <div key={s.label} className={`${s.width} rounded-xl border ${s.bg} p-4 text-center`}>
          <div className="font-display font-bold text-sm text-slate-900 dark:text-white">{s.label}</div>
          <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">{s.goal}</p>
          <p className="text-[11px] font-mono text-slate-600 dark:text-slate-400 mt-1.5">{s.formats}</p>
        </div>
      ))}
    </div>
  );
}

export function ContentSamplePosts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[
        { type: 'Blog Headline', title: 'How to Save RM300 a Month as a Diploma Student', detail: '1,200-word evergreen article optimized for Google search intent.' },
        { type: 'Social Carousel', title: '5 Practical Money Rules (Swipe →)', detail: 'Condensed 5-slide visual takeaway repurposed from the blog guide.' },
        { type: 'Email Newsletter', title: 'Subject: Your Free Monthly Budget Sheet', detail: 'Warm personal note linking readers directly to a downloadable template.' },
      ].map((c) => (
        <div key={c.type} className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-4">
          <div className="text-[11px] font-mono text-violet-600 dark:text-violet-400 mb-1.5">{c.type}</div>
          <h5 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-snug">{c.title}</h5>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{c.detail}</p>
        </div>
      ))}
    </div>
  );
}

export function UnusedPlaceholderGuard() {
  return (
    <span className="hidden">
      <XCircle />
    </span>
  );
}
