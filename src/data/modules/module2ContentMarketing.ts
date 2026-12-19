import { MODULE_ACCENTS, MODULE_IMAGES } from '../../lib/moduleStyles';
import type { LearningModule } from '../../types/curriculum';

export const module2ContentMarketing: LearningModule = {
  id: 'content-marketing',
  scope: 'module-2',
  number: 2,
  title: 'Content Marketing',
  shortTitle: 'Content Marketing',
  subtitle: 'Formats, Calendars, Storytelling, Funnels & SEO Synergy',
  description:
    'Learn how brands attract, educate, and earn trust from potential buyers through blog articles, educational videos, infographics, podcasts, e-books, social content, and email newsletters.',
  updatedLabel: 'Updated Dec 2026',
  heroImage: MODULE_IMAGES[2],
  accent: MODULE_ACCENTS[2],
  learningObjectives: [
    'Define content marketing and differentiate it from disruptive traditional advertising.',
    'Select suitable content formats—blogs, videos, infographics, podcasts, e-books, social posts, and newsletters—for specific goals.',
    'Plan a structured content calendar aligned with target audience stages inside the marketing funnel.',
    'Apply storytelling frameworks to make brand communication memorable and relatable.',
    'Explain how content marketing and SEO work together to generate compounding organic traffic.',
  ],
  introduction: [
    'Modern buyers dislike being interrupted by pushy sales pitches, yet they gladly spend hours reading helpful tutorials, watching product comparisons, and listening to insightful podcasts. Content marketing earns attention by delivering useful, relevant value before asking for a purchase.',
    'When executed consistently, great content becomes a permanent business asset: a single well-written guide or educational YouTube video can continue answering customer questions and attracting leads years after it was published.',
  ],
  chapters: [
    {
      id: 'content-intro-definition',
      number: 1,
      title: 'Introduction, Definition & Importance of Content Marketing',
      shortTitle: 'Intro & Definition',
      estimatedMinutes: 6,
      summary:
        'Discover why providing helpful information builds stronger authority and lower acquisition costs than constant hard selling.',
      sections: [
        {
          heading: 'What Is Content Marketing?',
          paragraphs: [
            'Content marketing is a strategic approach focused on creating and distributing valuable, relevant, and consistent content to attract and retain a clearly defined audience—and ultimately drive profitable customer action.',
            'Instead of shouting "Buy our insurance!", an insurer publishes an easy-to-read article titled "First-Time Car Owner Guide: What Actually Affects Your Premium." The reader learns something practical, trusts the brand’s expertise, and naturally requests a quote later.',
          ],
          bulletPoints: [
            { label: 'Builds Authority', detail: 'Educating customers positions the brand as a trusted expert instead of just another vendor.' },
            { label: 'Compounding Value', detail: 'Evergreen blog posts and videos continue attracting readers long after publishing day.' },
            { label: 'Lower Ad Dependence', detail: 'Strong organic content reduces how much a company must continuously pay for attention.' },
            { label: 'Better-Informed Buyers', detail: 'Educated prospects ask fewer basic questions and convert faster with lower refund rates.' },
          ],
        },
      ],
      realWorldExample: {
        brand: 'HubSpot Academy',
        context: 'B2B software company selling CRM and marketing automation tools globally.',
        strategy: 'Published thousands of free SEO blog guides, downloadable templates, and certification courses.',
        outcome: 'Attracted millions of organic monthly learners who naturally adopted HubSpot software as their careers grew.',
      },
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Content marketing attracts customers by solving their problems with free, helpful information before asking them to buy.',
        summaryMs:
          'Pemasaran kandungan menarik pelanggan dengan menyelesaikan masalah mereka melalui maklumat percuma dan berguna sebelum meminta mereka membeli.',
        terms: [
          {
            term: 'Evergreen Content',
            malay: 'Kandungan Malar Hijau',
            explanation: 'Content that stays accurate, useful, and searchable for years rather than expiring quickly.',
          },
          {
            term: 'Authority',
            malay: 'Kewibawaan / Kepakaran',
            explanation: 'Reputation earned when an audience consistently sees a brand as reliable and knowledgeable.',
          },
        ],
      },
      keyTakeaways: [
        'Good content helps the audience first and promotes the business second.',
        'Evergreen content acts as a compounding digital asset over time.',
      ],
    },
    {
      id: 'content-types-and-formats',
      number: 2,
      title: 'Seven Core Types of Content Marketing',
      shortTitle: 'Types of Content',
      estimatedMinutes: 8,
      summary:
        'Compare blog articles, videos, infographics, podcasts, e-books, social posts, and email newsletters to choose the best format.',
      sections: [
        {
          heading: 'Matching Format to Audience Preference',
          paragraphs: [
            'People consume information differently: commuters prefer audio podcasts, visual learners save infographics, searchers read blog guides, and hands-on learners watch video walkthroughs. Smart teams repurpose one core idea across multiple formats to save time.',
          ],
          visualId: 'content-types-grid',
          visualCaption: 'Overview of seven essential content marketing formats, ideal funnel stages, and primary strengths.',
        },
        {
          heading: 'How to Repurpose One Piece of Content',
          paragraphs: [
            'You do not need seven brand-new ideas every week. Start with one flagship piece—for example, a 1,200-word blog article—and slice it into a 60-second video summary, a 5-slide Instagram carousel, an infographic, a newsletter blurb, and a short podcast talking point.',
          ],
          visualId: 'content-sample-posts',
          visualCaption: 'Illustrative marketing content adaptations across a blog snippet, educational carousel, and email newsletter.',
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Combine multiple formats to reach different learning styles, and repurpose flagship pieces to maintain consistency without burnout.',
        summaryMs:
          'Gabungkan pelbagai format untuk mencapai gaya pembelajaran berbeza, dan olah semula kandungan utama bagi mengekalkan konsistensi tanpa keletihan kreatif.',
        terms: [
          {
            term: 'Content Repurposing',
            malay: 'Mengolah Semula Kandungan',
            explanation: 'Adapting one core idea or article into several formats such as video, slides, and emails.',
          },
          {
            term: 'Lead Magnet',
            malay: 'Magnet Prospek',
            explanation: 'A valuable free resource like an e-book or checklist offered in exchange for an email address.',
          },
        ],
      },
      keyTakeaways: [
        'Each format serves a different intent: blogs capture search, e-books capture leads, newsletters build retention.',
        'Repurposing multiplies reach without multiplying research hours.',
      ],
    },
    {
      id: 'strategy-audience-process',
      number: 3,
      title: 'Content Strategy, Audience Understanding & Creation Process',
      shortTitle: 'Strategy & Process',
      estimatedMinutes: 7,
      summary:
        'Follow the end-to-end editorial workflow from topic research and outlining through editing, publishing, and promotion.',
      sections: [
        {
          heading: 'The 6-Step Content Creation Workflow',
          paragraphs: [
            'Consistent quality rarely happens by improvisation. Professional marketing teams follow a structured pipeline so deadlines are met and every asset passes accuracy checks.',
          ],
          steps: [
            { step: '1. Research', detail: 'Audit audience questions, search queries, competitor gaps, and customer support tickets.' },
            { step: '2. Define Objective & Angle', detail: 'Decide what single reader takeaway and CTA the piece must deliver.' },
            { step: '3. Outline & Draft', detail: 'Structure headings logically so skimmers understand the entire argument in 10 seconds.' },
            { step: '4. Design & Edit', detail: 'Trim fluff, verify facts, add charts/photos, and tighten readability.' },
            { step: '5. Publish & Optimize', detail: 'Format headlines, alt text, internal links, and mobile spacing cleanly.' },
            { step: '6. Distribute & Measure', detail: 'Share across email/social channels and track performance after 30 days.' },
          ],
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'A repeatable six-step workflow keeps content accurate, aligned with real audience questions, and consistently published.',
        summaryMs:
          'Aliran kerja enam langkah yang boleh diulang memastikan kandungan tepat, selaras dengan soalan audiens sebenar, dan diterbitkan secara konsisten.',
        terms: [
          {
            term: 'Editorial Workflow',
            malay: 'Aliran Kerja Editorial',
            explanation: 'Step-by-step system guiding content from idea research to publishing and review.',
          },
        ],
      },
      keyTakeaways: [
        'Great content starts by listening to real customer questions—not guessing.',
        'Spend as much energy distributing and promoting a piece as you spent creating it.',
      ],
    },
    {
      id: 'content-calendars',
      number: 4,
      title: 'Content Planning & Sample Content Calendar',
      shortTitle: 'Content Calendars',
      estimatedMinutes: 6,
      summary:
        'Organize weekly topics, platforms, formats, and publishing dates with a clear editorial calendar.',
      sections: [
        {
          heading: 'Why Every Team Needs a Content Calendar',
          paragraphs: [
            'A content calendar turns scattered ideas into an actionable monthly schedule. It prevents last-minute panic, ensures balanced coverage of educational versus promotional posts, and aligns launches with holidays such as Merdeka, Hari Raya, Back-to-Campus, or year-end sales.',
          ],
          visualId: 'content-calendar-sample',
          visualCaption: 'Sample two-week editorial content calendar showing format variety, channel pairing, and funnel stages.',
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Content calendars prevent rushed publishing, balance topics across the funnel, and align promotions with key seasonal dates.',
        summaryMs:
          'Kalendar kandungan mengelakkan penerbitan tergesa-gesa, menyeimbangkan topik mengikut corong pemasaran, dan menyelaraskan promosi dengan tarikh bermusim.',
        terms: [
          {
            term: 'Content Calendar',
            malay: 'Kalendar Kandungan',
            explanation: 'A visual schedule detailing what will be published, on which platform, by whom, and on what date.',
          },
        ],
      },
      keyTakeaways: [
        'Include date, channel, content pillar, format, CTA, and status for every calendar row.',
        'Plan major seasonal campaigns 4 to 6 weeks ahead of peak dates.',
      ],
    },
    {
      id: 'storytelling-and-distribution',
      number: 5,
      title: 'Storytelling in Marketing & Distribution Channels',
      shortTitle: 'Storytelling & Channels',
      estimatedMinutes: 7,
      summary:
        'Use classic narrative arcs to make brand ideas unforgettable, then distribute across owned, earned, and paid channels.',
      sections: [
        {
          heading: 'The Problem–Tension–Resolution Framework',
          paragraphs: [
            'Facts inform, but stories stick in memory. Most memorable brand stories follow a simple three-part structure: introduce a relatable customer facing a clear obstacle, show how they wrestle with options, and reveal the practical transformation after finding a solution.',
          ],
          bulletPoints: [
            { label: 'Owned Media', detail: 'Channels you control fully—website, blog, email list, and mobile app.' },
            { label: 'Earned Media', detail: 'Organic shares, press coverage, customer reviews, and word-of-mouth mentions.' },
            { label: 'Paid Media', detail: 'Sponsored placements such as Meta ads, YouTube pre-rolls, and influencer sponsorships.' },
          ],
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Make the customer—not the brand—the hero of your story, and balance owned, earned, and paid distribution.',
        summaryMs:
          'Jadikan pelanggan—bukan jenama—sebagai wira cerita anda, dan seimbangkan pengedaran saluran milik sendiri, diperolehi, serta berbayar.',
        terms: [
          {
            term: 'Owned Media',
            malay: 'Media Milik Sendiri',
            explanation: 'Digital platforms fully controlled by the brand, such as a website or email newsletter.',
          },
          {
            term: 'Earned Media',
            malay: 'Media Diperolehi',
            explanation: 'Free exposure earned through customer shares, reviews, or journalist mentions.',
          },
        ],
      },
      keyTakeaways: [
        'Anchor storytelling around customer challenges and genuine outcomes.',
        'Strong distribution combines owned, earned, and paid channels together.',
      ],
    },
    {
      id: 'funnel-seo-metrics',
      number: 6,
      title: 'Content Marketing Funnel, SEO Relationship & Performance',
      shortTitle: 'Funnel, SEO & Metrics',
      estimatedMinutes: 8,
      summary:
        'Map content to TOFU, MOFU, and BOFU stages, connect SEO with editorial quality, and track meaningful results.',
      sections: [
        {
          heading: 'The Content Marketing Funnel (TOFU · MOFU · BOFU)',
          paragraphs: [
            'A reader discovering a topic for the first time needs a beginner guide, not a pricing comparison table. Organizing content by funnel stage ensures every reader gets the right message at the exact moment they need it.',
          ],
          visualId: 'content-funnel-diagram',
          visualCaption: 'Top (TOFU), Middle (MOFU), and Bottom (BOFU) content funnel with matching formats and sample goals.',
        },
        {
          heading: 'How Content Marketing and SEO Power Each Other',
          paragraphs: [
            'Search Engine Optimization (SEO) needs high-quality content to rank, while content needs SEO keyword research and clear headings so people actually find it. Think of SEO as the highway signage and content as the destination.',
          ],
          bulletPoints: [
            { label: 'Organic Traffic & Time on Page', detail: 'Shows whether readers find your content searchable and engaging enough to stay.' },
            { label: 'Newsletter Sign-ups / Downloads', detail: 'Measures how well MOFU lead magnets turn anonymous visitors into warm leads.' },
            { label: 'Assisted Conversions', detail: 'Tracks sales where customers read a blog post or watched a video earlier in their journey.' },
          ],
        },
      ],
      commonMistakes: [
        'Writing strictly about company awards instead of problems customers care about.',
        'Skipping clear CTAs so engaged readers leave without knowing their next step.',
        'Publishing once and never updating older articles with fresh statistics.',
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Serve educational content at the top of the funnel, comparisons in the middle, and proof-driven offers at the bottom—all optimized for search.',
        summaryMs:
          'Sediakan kandungan pendidikan di bahagian atas corong, perbandingan di tengah, dan tawaran berasaskan bukti di bahagian bawah—semuanya dioptimumkan untuk carian.',
        terms: [
          {
            term: 'TOFU / MOFU / BOFU',
            malay: 'Atas / Tengah / Bawah Corong',
            explanation: 'Stages of buyer readiness: Top (Awareness), Middle (Consideration), and Bottom (Decision).',
          },
          {
            term: 'SEO (Search Engine Optimization)',
            malay: 'Pengoptimuman Enjin Carian',
            explanation: 'Optimizing content so it appears higher in unpaid Google search results.',
          },
        ],
      },
      keyTakeaways: [
        'Pair every funnel stage with a matching content format and CTA.',
        'Content marketing without SEO misses free search demand; SEO without useful content fails to convert.',
      ],
    },
  ],
  caseStudies: [
    {
      title: 'Patagonia’s Editorial Environmental Storytelling',
      industry: 'Outdoor Apparel & Retail',
      scenario: 'An outdoor clothing company competing against fast-fashion brands with much lower price points.',
      challenge: 'Justify premium product pricing while staying authentic to sustainability values.',
      strategy: [
        'Published mini-documentaries and long-form essays about repairability, conservation, and outdoor adventures.',
        'Created the "Worn Wear" program teaching customers how to repair jackets rather than discard them.',
      ],
      outcome: 'Built extraordinary customer loyalty, global earned media coverage, and durable long-term brand preference.',
      lesson: 'Content anchored in clear values attracts customers who become vocal lifelong advocates.',
    },
  ],
  glossary: [
    { term: 'Content Calendar', malayTerm: 'Kalendar Kandungan', definition: 'Schedule mapping upcoming topics, formats, owners, and publish dates.', example: 'Scheduling 4 Reels and 2 blog guides ahead of Merdeka week.' },
    { term: 'Evergreen Content', malayTerm: 'Kandungan Malar Hijau', definition: 'Timeless material remaining useful long after publication.', example: 'A beginner guide explaining how to write a CV.' },
    { term: 'Lead Magnet', malayTerm: 'Magnet Prospek', definition: 'Free high-value asset exchanged for contact information.', example: 'A downloadable PDF budget planner in exchange for an email.' },
    { term: 'MOFU', malayTerm: 'Pertengahan Corong', definition: 'Middle of Funnel stage where buyers compare options.', example: 'Publishing a comparison guide between two skincare routines.' },
    { term: 'Owned Media', malayTerm: 'Media Milik Sendiri', definition: 'Channels fully controlled by the company.', example: 'Official blog, website, and subscriber newsletter.' },
    { term: 'Repurposing', malayTerm: 'Olah Semula Kandungan', definition: 'Transforming one piece of content into multiple formats.', example: 'Turning a podcast episode into 4 short video clips.' },
  ],
  quiz: [
    {
      id: 'm2-q1',
      moduleId: 'content-marketing',
      type: 'mcq',
      question: 'Which of the following is the BEST example of evergreen content?',
      options: [
        'Yesterday’s flash sale announcement',
        'A step-by-step guide on how to calculate break-even pricing',
        'Live score updates from a weekend match',
        'A 24-hour Instagram Story poll',
      ],
      correctIndex: 1,
      explanation: 'Evergreen content remains accurate and valuable for years, unlike temporary sales or daily news.',
      difficulty: 'Core',
    },
    {
      id: 'm2-q2',
      moduleId: 'content-marketing',
      type: 'true_false',
      question: 'True or False: Email newsletters and a company’s official blog are examples of Owned Media.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True. The business directly controls its website, blog, and email list without renting algorithm access.',
      difficulty: 'Core',
    },
    {
      id: 'm2-q3',
      moduleId: 'content-marketing',
      type: 'mcq',
      question: 'Which content format works best as a lead magnet offered in exchange for a visitor’s email address?',
      options: ['A generic banner ad', 'A downloadable practical e-book or checklist', 'A broken link', 'An unlabeled photo'],
      correctIndex: 1,
      explanation: 'E-books, templates, and checklists deliver strong immediate value worthy of signing up.',
      difficulty: 'Applied',
    },
    {
      id: 'm2-q4',
      moduleId: 'content-marketing',
      type: 'mcq',
      question: 'At which funnel stage should a brand publish product comparisons, demos, and customer case studies?',
      options: ['Before Awareness', 'MOFU / BOFU (Consideration & Decision)', 'Only after a refund', 'Never publish case studies'],
      correctIndex: 1,
      explanation: 'Buyers actively comparing brands need proof, case studies, and detailed comparisons in MOFU/BOFU.',
      difficulty: 'Applied',
    },
    {
      id: 'm2-q5',
      moduleId: 'content-marketing',
      type: 'true_false',
      question: 'True or False: Repurposing means copying and pasting the exact same raw file everywhere without adjusting format.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False. Effective repurposing adapts one core idea into native formats tailored to each platform.',
      difficulty: 'Core',
    },
    {
      id: 'm2-q6',
      moduleId: 'content-marketing',
      type: 'mcq',
      question: 'How do Content Marketing and SEO depend on each other?',
      options: [
        'They are completely unrelated',
        'SEO replaces the need for readable articles',
        'Content provides valuable answers while SEO helps users discover them in search',
        'Content is only used in paid ads',
      ],
      correctIndex: 2,
      explanation: 'SEO relies on quality content to rank, and content relies on SEO research to match what people actually search.',
      difficulty: 'Core',
    },
    {
      id: 'm2-q7',
      moduleId: 'content-marketing',
      type: 'mcq',
      question: 'What is the main purpose of maintaining a content calendar?',
      options: [
        'To delete older blog posts every week',
        'To organize topics, formats, channels, and publish dates ahead of time',
        'To avoid tracking performance metrics',
        'To make every post purely promotional',
      ],
      correctIndex: 1,
      explanation: 'A content calendar brings consistency, strategic balance, and seasonal alignment to publishing.',
      difficulty: 'Core',
    },
    {
      id: 'm2-q8',
      moduleId: 'content-marketing',
      type: 'true_false',
      question: 'True or False: Effective brand storytelling usually treats the customer—and their challenge—as the hero of the narrative.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True. Centering stories on customer challenges makes the message relatable and persuasive.',
      difficulty: 'Core',
    },
  ],
};
