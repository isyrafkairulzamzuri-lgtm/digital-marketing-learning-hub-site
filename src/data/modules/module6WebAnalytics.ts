import { MODULE_ACCENTS } from '../../lib/moduleStyles';
import type { LearningModule } from '../../types/curriculum';

export const module6WebAnalytics: LearningModule = {
  id: 'web-analytics',
  scope: 'module-6',
  number: 6,
  title: 'Web Analytics',
  shortTitle: 'Web Analytics',
  subtitle: 'Traffic Sources, KPIs, GA4, Funnels & Data-Driven Decisions',
  description:
    'Turn website data into smarter marketing decisions using traffic attribution, core KPIs (sessions, users, engagement rate, conversion rate), funnels, and illustrative GA4 dashboards.',
  updatedLabel: 'Updated Dec 2026',
  coverSvgType: 'analytics',
  accent: MODULE_ACCENTS[6],
  learningObjectives: [
    'Explain why web analytics replaces guesswork with measurable marketing evidence.',
    'Differentiate between Organic Search, Direct, Referral, Social Media, and Paid Advertising traffic.',
    'Define key metrics accurately: Page Views, Users, Sessions, Bounce Rate, Engagement Rate, and Conversion Rate.',
    'Interpret illustrative GA4 dashboards and funnel charts to spot top-performing channels and drop-offs.',
    'Translate raw numbers into clear recommendations inside a marketing performance report.',
  ],
  introduction: [
    'Traditional billboard advertisers often struggled to prove how many people actually bought a product because of a sign on the highway. Digital marketing removes that blind spot: nearly every click, scroll, page view, and purchase can be measured ethically and accurately.',
    'Web analytics is the practice of collecting, organizing, and interpreting website data so marketers can invest more time and budget into what works—and fix what underperforms.',
  ],
  chapters: [
    {
      id: 'understanding-data-and-traffic',
      number: 1,
      title: 'Introduction & Five Main Website Traffic Sources',
      shortTitle: 'Traffic Sources',
      estimatedMinutes: 7,
      summary:
        'Learn where website visitors come from and how attribution clarifies which channels truly fuel growth.',
      sections: [
        {
          heading: 'Understanding Website Traffic Channels',
          paragraphs: [
            'Grouping visitors by origin lets you compare channel quality instead of just counting total visits. Below are the five primary traffic sources tracked across platforms like Google Analytics 4 (GA4):',
          ],
          visualId: 'analytics-traffic-sources',
          visualCaption: 'Illustrative Example: Sample monthly traffic mix by acquisition channel (educational dataset, not real business data).',
        },
        {
          heading: 'Defining Each Traffic Source',
          paragraphs: [
            'Notice how each channel reveals something different about customer awareness and campaign effectiveness.',
          ],
          bulletPoints: [
            { label: 'Organic Search', detail: 'Visitors arriving from unpaid Google/Bing search results after clicking an SEO-ranked page.' },
            { label: 'Direct Traffic', detail: 'Visitors typing your URL directly, opening a bookmark, or arriving without traceable referrer info.' },
            { label: 'Referral Traffic', detail: 'Visitors clicking hyperlinks placed on partner websites, blogs, directories, or news portals.' },
            { label: 'Social Media', detail: 'Visitors clicking links inside Instagram, TikTok, Facebook, YouTube, LinkedIn, or X.' },
            { label: 'Paid Advertising', detail: 'Visitors clicking sponsored placements such as Google Search Ads or Meta paid campaigns.' },
          ],
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Tracking traffic sources tells you whether customers discover your website through SEO, social media, partner referrals, direct habits, or paid ads.',
        summaryMs:
          'Menjejaki sumber trafik memberitahu anda sama ada pelanggan menemui laman web anda melalui SEO, media sosial, rujukan rakan kongsi, akses terus, atau iklan berbayar.',
        terms: [
          {
            term: 'Referral Traffic',
            malay: 'Trafik Rujukan',
            explanation: 'Visitors arriving from hyperlinks located on other websites.',
          },
          {
            term: 'Attribution',
            malay: 'Atribusi',
            explanation: 'Assigning credit to the marketing channels that introduced or converted a customer.',
          },
        ],
      },
      keyTakeaways: [
        'Never judge a channel by visit count alone—compare conversion rate and revenue per visitor too.',
        'Healthy businesses diversify traffic across multiple channels rather than relying on one paid source.',
      ],
    },
    {
      id: 'kpis-and-metrics',
      number: 2,
      title: 'Essential KPIs: Users, Sessions, Page Views & Engagement',
      shortTitle: 'KPIs & Metrics',
      estimatedMinutes: 7,
      summary:
        'Master the exact definitions of Users, Sessions, Page Views, Bounce Rate, Engagement Rate, and Conversion Rate.',
      sections: [
        {
          heading: 'KPIs vs. Raw Metrics',
          paragraphs: [
            'Every number in analytics is a metric, but only metrics tied directly to your business objective are Key Performance Indicators (KPIs). For an e-commerce site, Conversion Rate and Revenue are KPIs; for an educational blog, Engaged Sessions and Newsletter Sign-ups matter most.',
          ],
          bulletPoints: [
            { label: 'Users', detail: 'Unique individuals who visit your site during a selected timeframe (returning tomorrow still counts as 1 user).' },
            { label: 'Sessions', detail: 'Individual visits. If 1 user visits in the morning and again at night, that equals 1 User and 2 Sessions.' },
            { label: 'Page Views', detail: 'Total number of web pages loaded, including repeated views of the same page.' },
            { label: 'Engagement Rate (GA4)', detail: 'Percentage of sessions lasting >10 seconds, triggering a key event, or viewing 2+ pages.' },
            { label: 'Bounce Rate', detail: 'Inverse of Engagement Rate in GA4: percentage of sessions that were NOT engaged.' },
            { label: 'Conversion Rate', detail: 'Percentage of sessions or users completing a target action such as submitting a form or purchasing.' },
          ],
        },
        {
          heading: 'Illustrative GA4 Sample Dashboard',
          paragraphs: [
            'Explore how a realistic Diploma-level analytics report looks inside Google Analytics 4. Use the interactive timeframe buttons below to inspect trends. All numbers shown are sample illustrative figures strictly for learning.',
          ],
          visualId: 'analytics-ga4-dashboard',
          visualCaption: 'Illustrative Example: Sample GA4 weekly performance chart and KPI overview (educational dataset only).',
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'One User can create multiple Sessions and view many Page Views. GA4 uses Engagement Rate to measure meaningful visits.',
        summaryMs:
          'Satu Pengguna boleh mencipta beberapa Sesi dan melihat banyak Paparan Halaman. GA4 menggunakan Kadar Penglibatan untuk mengukur lawatan yang bermakna.',
        terms: [
          {
            term: 'KPI (Key Performance Indicator)',
            malay: 'Petunjuk Prestasi Utama',
            explanation: 'A core metric tied directly to a strategic marketing or business goal.',
          },
          {
            term: 'Session',
            malay: 'Sesi Lawatan',
            explanation: 'A single continuous group of user interactions within a website timeframe.',
          },
        ],
      },
      keyTakeaways: [
        'Page Views ≥ Sessions ≥ Users in almost every normal reporting period.',
        'In GA4, Engagement Rate + Bounce Rate = 100%.',
      ],
    },
    {
      id: 'funnels-reporting-decisions',
      number: 3,
      title: 'Marketing Funnels, Data Interpretation & Decisions',
      shortTitle: 'Funnels & Reports',
      estimatedMinutes: 8,
      summary:
        'Connect analytics numbers to real business improvements by pinpointing drop-offs and identifying high-ROI channels.',
      sections: [
        {
          heading: 'Identifying Which Channel Brings the Best Customers',
          paragraphs: [
            'Look at the illustrative comparison below: Paid Social delivered the highest number of visits, yet Organic Search generated the highest Conversion Rate and strongest total sales! Without analytics, a marketer might mistakenly put 100% of the budget into the channel with the most raw clicks.',
          ],
          visualId: 'analytics-channel-roi',
          visualCaption: 'Illustrative Example: Comparing raw sessions vs. conversion rate and sample orders across channels (educational dataset).',
        },
        {
          heading: 'Visualizing Step-by-Step Drop-Offs',
          paragraphs: [
            'Funnel reports highlight the single leakiest step in a customer journey—showing whether shoppers abandon during product viewing, cart review, or final payment.',
          ],
          visualId: 'analytics-funnel-chart',
          visualCaption: 'Illustrative Example: Sample website conversion funnel drop-off visualization.',
        },
        {
          heading: 'Writing Clear Marketing Performance Reports',
          paragraphs: [
            'Strong reports follow a concise 3-part narrative: What Happened (key metric shift with timeframe), Why It Happened (campaign or audience context), and What We Should Do Next (one actionable test or budget shift).',
          ],
        },
      ],
      commonMistakes: [
        'Reporting giant spreadsheets of numbers with zero recommendations or interpretation.',
        'Judging success on a single unusual day instead of multi-week trends.',
        'Forgetting UTM tracking tags on email and social links so traffic appears mislabeled as "Direct".',
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Data has value only when translated into decisions. Compare conversion quality across channels and fix the biggest funnel drop-off first.',
        summaryMs:
          'Data hanya bernilai apabila diterjemahkan kepada keputusan. Bandingkan kualiti penukaran antara saluran dan baiki keciciran terbesar dalam corong terlebih dahulu.',
        terms: [
          {
            term: 'Data-Driven Decision',
            malay: 'Keputusan Berasaskan Data',
            explanation: 'Making marketing choices supported by observed metrics rather than guesses or personal opinion.',
          },
          {
            term: 'UTM Parameter',
            malay: 'Parameter UTM',
            explanation: 'Short tags added to campaign URLs so GA4 accurately identifies which ad or post sent the click.',
          },
        ],
      },
      keyTakeaways: [
        'High traffic does not automatically equal high sales—compare conversion efficiency across channels.',
        'Always conclude analytics reports with concrete, testable next actions.',
      ],
    },
  ],
  caseStudies: [
    {
      title: 'Online Bookstore Reallocating Budget Using Sample GA4 Insights',
      industry: 'Retail E-commerce (Illustrative Scenario)',
      scenario: 'A campus bookstore spent equally on social boost ads and email newsletters assuming social drove more revenue.',
      challenge: 'Total monthly ad spend rose while net profits remained flat.',
      strategy: [
        'Tagged every newsletter link and Instagram Story with clean UTM parameters.',
        'Reviewed 90-day GA4 acquisition data comparing Conversion Rate and Average Order Value per channel.',
      ],
      outcome: 'Discovered Organic Search and Email converted at nearly triple the rate of cold social clicks, guiding a balanced reallocation toward SEO guides and subscriber offers.',
      lesson: 'Always verify assumptions against actual conversion data before scaling marketing budgets.',
    },
  ],
  glossary: [
    { term: 'Bounce Rate', malayTerm: 'Kadar Lantunan', definition: 'In GA4, percentage of unengaged sessions.', example: 'If Engagement Rate is 62%, Bounce Rate is 38%.' },
    { term: 'Engagement Rate', malayTerm: 'Kadar Penglibatan', definition: 'Sessions lasting >10s, viewing 2+ pages, or triggering a key event.', example: 'Clear helpful articles lift engagement rates.' },
    { term: 'GA4 (Google Analytics 4)', malayTerm: 'Google Analytics 4', definition: 'Event-based web and app analytics platform.', example: 'Tracking scroll depth, button clicks, and checkout completions.' },
    { term: 'Page Views', malayTerm: 'Paparan Halaman', definition: 'Total pages loaded including repeats.', example: 'Refreshing a page twice generates extra page views.' },
    { term: 'Session', malayTerm: 'Sesi', definition: 'Single visit grouping user actions together.', example: 'One customer visiting morning and night = 2 sessions.' },
    { term: 'UTM Tag', malayTerm: 'Tag UTM', definition: 'Tracking parameter added to links for accurate source reporting.', example: '?utm_source=instagram&utm_medium=social' },
  ],
  quiz: [
    {
      id: 'm6-q1',
      moduleId: 'web-analytics',
      type: 'mcq',
      question: 'If ONE student visits your website on Monday morning and returns again on Monday night, how does analytics count that?',
      options: [
        '2 Users and 1 Session',
        '1 User and 2 Sessions',
        '2 Users and 2 Sessions',
        '0 Sessions',
      ],
      correctIndex: 1,
      explanation: 'A returning visitor during the reporting period counts as 1 unique User, while two separate visits create 2 Sessions.',
      difficulty: 'Applied',
    },
    {
      id: 'm6-q2',
      moduleId: 'web-analytics',
      type: 'true_false',
      question: 'True or False: In Google Analytics 4 (GA4), if a website’s Engagement Rate is 65%, its Bounce Rate is 35%.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True. In GA4, Bounce Rate is strictly defined as the inverse of Engagement Rate (100% − Engagement Rate).',
      difficulty: 'Core',
    },
    {
      id: 'm6-q3',
      moduleId: 'web-analytics',
      type: 'mcq',
      question: 'Visitors arriving on your website by clicking a link in another blogger’s product review article are classified as:',
      options: ['Direct Traffic', 'Referral Traffic', 'Paid Search', 'Offline Traffic'],
      correctIndex: 1,
      explanation: 'Links from external third-party websites are categorized as Referral Traffic.',
      difficulty: 'Core',
    },
    {
      id: 'm6-q4',
      moduleId: 'web-analytics',
      type: 'mcq',
      question: 'Channel A sends 4,000 visits and 40 orders (1% CR). Channel B sends 1,000 visits and 50 orders (5% CR). Which channel drove MORE orders?',
      options: ['Channel A', 'Channel B', 'Both are equal', 'Cannot be determined'],
      correctIndex: 1,
      explanation: 'Channel B generated 50 orders from a quarter of the traffic—showing why conversion quality matters more than raw clicks.',
      difficulty: 'Applied',
    },
    {
      id: 'm6-q5',
      moduleId: 'web-analytics',
      type: 'true_false',
      question: 'True or False: Adding UTM parameters to social and newsletter URLs helps analytics identify the exact source of incoming clicks.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True. UTM tags label source, medium, and campaign so traffic is attributed accurately instead of falling into Direct.',
      difficulty: 'Core',
    },
    {
      id: 'm6-q6',
      moduleId: 'web-analytics',
      type: 'mcq',
      question: 'What distinguishes a good marketing performance report from a raw spreadsheet dump?',
      options: [
        'Using the smallest possible font size',
        'Explaining what changed, why it likely changed, and recommending specific next actions',
        'Deleting low-performing channels from the chart',
        'Omitting timeframes completely',
      ],
      correctIndex: 1,
      explanation: 'Decision-makers need clear interpretation and actionable next steps, not just unlabeled numbers.',
      difficulty: 'Core',
    },
  ],
};
