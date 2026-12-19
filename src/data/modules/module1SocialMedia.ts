import { MODULE_ACCENTS, MODULE_IMAGES } from '../../lib/moduleStyles';
import type { LearningModule } from '../../types/curriculum';

export const module1SocialMedia: LearningModule = {
  id: 'social-media',
  scope: 'module-1',
  number: 1,
  title: 'Social Media Marketing',
  shortTitle: 'Social Media',
  subtitle: 'Platforms, Audience Psychology, Content Formats, Campaigns & Paid Social',
  description:
    'Master how brands build communities, run targeted ad campaigns, collaborate with creators, and measure real business outcomes across Facebook, Instagram, TikTok, YouTube, LinkedIn, X, and Pinterest.',
  updatedLabel: 'Updated Dec 2026',
  heroImage: MODULE_IMAGES[1],
  accent: MODULE_ACCENTS[1],
  learningObjectives: [
    'Define social media marketing and explain its strategic role in attracting, engaging, and retaining customers.',
    'Compare the audience demographics, content strengths, and business use cases of seven major social media platforms.',
    'Distinguish between organic social media marketing and paid social advertising, including when to combine both.',
    'Plan a structured social media campaign with clear goals, audience personas, content pillars, and KPIs.',
    'Evaluate influencer partnerships and interpret core social performance metrics accurately.',
  ],
  introduction: [
    'Social media platforms have transformed how customers discover new products, compare brands, ask questions, and make purchasing decisions. Instead of one-way television or newspaper announcements, businesses now participate in two-way conversations where feedback happens in seconds.',
    'For Diploma students entering modern marketing teams, understanding social media goes far beyond posting attractive photos. Effective social media marketing combines audience research, platform-specific storytelling, paid targeting, community management, and careful measurement.',
  ],
  chapters: [
    {
      id: 'intro-and-importance',
      number: 1,
      title: 'Introduction, Definition & Importance of Social Media Marketing',
      shortTitle: 'Intro & Importance',
      estimatedMinutes: 6,
      summary:
        'Understand what social media marketing means, why businesses invest in it, and how it supports every stage of the customer journey.',
      sections: [
        {
          heading: 'What Social Media Marketing Means',
          paragraphs: [
            'Social media marketing (SMM) is the strategic use of online social platforms to connect with an audience, build brand awareness, drive website traffic, generate leads, and increase sales. It includes publishing helpful or entertaining content, replying to comments and direct messages, collaborating with creators, running targeted advertisements, and analyzing results.',
            'Why it matters: Billions of consumers open social apps daily to search for dining ideas, read product reviews, learn new skills, and follow brands they trust. A well-managed social presence acts as both a digital storefront and a real-time customer service desk.',
          ],
          bulletPoints: [
            {
              label: 'Brand Visibility',
              detail: 'Places products in front of targeted audiences who may never have searched for the brand name directly.',
            },
            {
              label: 'Two-Way Communication',
              detail: 'Turns passive viewers into active communities through polls, comments, Q&As, and direct messaging.',
            },
            {
              label: 'Cost-Effective Reach',
              detail: 'Small businesses can start organically with zero media spend and scale with flexible ad budgets.',
            },
            {
              label: 'Market Research',
              detail: 'Comments, saves, and shares reveal honest customer preferences, objections, and product ideas.',
            },
          ],
        },
        {
          heading: 'How Social Media Fits the Customer Journey',
          paragraphs: [
            'Customers rarely buy immediately after seeing a single post. First they discover a brand (Awareness), then they explore posts and reviews to compare options (Consideration), and finally they click a link, message the seller, or visit a store (Conversion). Afterwards, helpful support and community posts encourage repeat purchases (Retention).',
          ],
          steps: [
            { step: 'Discover', detail: 'A student sees a 15-second TikTok video reviewing a local iced coffee brand.' },
            { step: 'Evaluate', detail: 'They open the Instagram profile, check Story highlights, prices, and customer comments.' },
            { step: 'Purchase', detail: 'They tap the link in bio or order via the brand’s promo code.' },
            { step: 'Advocate', detail: 'They share a photo of their drink and tag the brand, introducing it to their own friends.' },
          ],
        },
      ],
      realWorldExample: {
        brand: 'ZUS Coffee (Malaysia)',
        context: 'Rapidly expanding specialty coffee chain competing against established international cafes.',
        strategy: 'Used approachable, meme-friendly posts, seasonal beverage teasers on Instagram and TikTok, and app-exclusive voucher campaigns.',
        outcome: 'Built strong youth recognition and drove measurable repeat orders through its mobile app ecosystem.',
      },
      prosCons: {
        advantages: [
          'Fast feedback loop allows rapid campaign improvements.',
          'Granular audience targeting by age, location, interest, and behavior.',
          'Humanizes brands through behind-the-scenes stories and founder voices.',
        ],
        disadvantages: [
          'Organic reach fluctuates constantly when platform algorithms change.',
          'Requires consistent creative output to avoid audience fatigue.',
          'Public complaints can damage reputation if handled poorly.',
        ],
      },
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Social media marketing uses online platforms to build relationships, share valuable content, and turn engaged audiences into loyal customers.',
        summaryMs:
          'Pemasaran media sosial menggunakan platform dalam talian untuk membina hubungan, berkongsi kandungan bernilai, dan menukar audiens yang aktif menjadi pelanggan setia.',
        terms: [
          {
            term: 'Brand Awareness',
            malay: 'Kesedaran Jenama',
            explanation: 'How easily people recognize and remember a brand when thinking of a product category.',
          },
          {
            term: 'Algorithm',
            malay: 'Algoritma',
            explanation: 'The automated ranking system that decides which posts appear in each user’s feed.',
          },
          {
            term: 'Two-Way Communication',
            malay: 'Komunikasi Dua Hala',
            explanation: 'Interactive dialogue where both brand and customer can speak, reply, and learn from each other.',
          },
        ],
      },
      keyTakeaways: [
        'Social media marketing is a two-way relationship channel, not just a digital billboard.',
        'Every post should support a clear objective: awareness, consideration, conversion, or retention.',
        'Consistent listening to comments provides free consumer insight.',
      ],
    },
    {
      id: 'major-platforms',
      number: 2,
      title: 'Major Social Media Platforms & Audience Fit',
      shortTitle: 'Major Platforms',
      estimatedMinutes: 8,
      summary:
        'Explore the strengths, formats, and ideal business uses of Facebook, Instagram, TikTok, YouTube, LinkedIn, X, and Pinterest.',
      sections: [
        {
          heading: 'Choosing the Right Platform Instead of Being Everywhere',
          paragraphs: [
            'One of the biggest misconceptions among beginners is that a brand must post on every social network. In reality, each platform has distinct user expectations, content formats, and discovery engines. A smart marketer selects two or three primary platforms where the target audience already spends time.',
          ],
          visualId: 'social-platform-matrix',
          visualCaption: 'Comparison of the seven major social platforms, primary audience intent, and best-fit content formats.',
        },
        {
          heading: 'Deep Dive into the Seven Platforms',
          paragraphs: [
            'Understanding the nuance behind each platform helps you adapt the same brand message into native content that performs naturally.',
          ],
          bulletPoints: [
            {
              label: 'Facebook',
              detail: 'Strong community reach via Groups, local business pages, Marketplace, and mature ad targeting. Ideal for SMEs, families, local services, and events.',
            },
            {
              label: 'Instagram',
              detail: 'Visual discovery powerhouse using Reels, Carousels, Stories, and Shopping tags. Popular for fashion, food, beauty, lifestyle, and travel brands.',
            },
            {
              label: 'TikTok',
              detail: 'Interest-driven short-form video engine where new accounts can go viral without huge follower counts. Thrives on authenticity, hooks, sounds, and tutorials.',
            },
            {
              label: 'YouTube',
              detail: 'World’s second-largest search engine for long-form education, product reviews, vlogs, and Shorts. Video assets keep bringing traffic for months or years.',
            },
            {
              label: 'LinkedIn',
              detail: 'Professional network for B2B marketing, recruitment, thought leadership, and industry partnerships. Works best with practical insights and case studies.',
            },
            {
              label: 'X (formerly Twitter)',
              detail: 'Real-time conversation hub suited for breaking news, brand banter, customer support, and live event commentary.',
            },
            {
              label: 'Pinterest',
              detail: 'Visual planning and search platform where users save inspiration for weddings, recipes, home decor, fashion, and DIY projects.',
            },
          ],
        },
        {
          heading: 'How Businesses Format Posts Across Instagram, TikTok & Facebook',
          paragraphs: [
            'Notice how a single coffee product launch is packaged differently depending on platform culture: a polished visual carousel on Instagram, an energetic 15-second behind-the-bar recipe on TikTok, and an informative community promo post with direct location details on Facebook.',
          ],
          visualId: 'social-post-mockups',
          visualCaption: 'Illustrative examples showing how one product adapts across Instagram, TikTok, and Facebook.',
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Never copy-paste identical posts everywhere. Match your platform to your audience habits, content format, and business goal.',
        summaryMs:
          'Jangan salin dan tampal hantaran yang sama di semua tempat. Padankan platform dengan tabiat audiens, format kandungan, dan matlamat perniagaan anda.',
        terms: [
          {
            term: 'Short-Form Video',
            malay: 'Video Bentuk Pendek',
            explanation: 'Vertical videos usually lasting 15 to 60 seconds designed for mobile viewing on TikTok, Reels, and Shorts.',
          },
          {
            term: 'B2B (Business-to-Business)',
            malay: 'Perniagaan-ke-Perniagaan',
            explanation: 'Companies selling products or services to other organizations, strongly supported on LinkedIn.',
          },
        ],
      },
      keyTakeaways: [
        'Facebook excels for local communities and detailed ads; Instagram for aesthetic storytelling; TikTok for interest-based viral discovery.',
        'YouTube and Pinterest behave like visual search engines with long content lifespans.',
        'Focus deeply on 2–3 relevant platforms rather than spreading effort thinly across seven.',
      ],
    },
    {
      id: 'audiences-and-strategy',
      number: 3,
      title: 'Understanding Audiences & Building a Social Strategy',
      shortTitle: 'Audience & Strategy',
      estimatedMinutes: 7,
      summary:
        'Learn how to define target personas, establish content pillars, and balance entertainment, education, and promotion.',
      sections: [
        {
          heading: 'Building a Practical Audience Persona',
          paragraphs: [
            'An audience persona is a semi-fictional profile describing your ideal customer based on real observations and data. Knowing who you are speaking to makes writing captions, picking visual styles, and choosing posting times far simpler.',
          ],
          bulletPoints: [
            { label: 'Demographics', detail: 'Age bracket, location, student/employment status, and income tier.' },
            { label: 'Pain Points', detail: 'Problems they want solved quickly (e.g., tight budget, lack of time, skincare sensitivity).' },
            { label: 'Content Habits', detail: 'Which apps they open during commute hours versus late evening.' },
            { label: 'Buying Triggers', detail: 'What finally convinces them to buy—peer reviews, free delivery, warranties, or limited drops.' },
          ],
        },
        {
          heading: 'Content Pillars and the 4-1-1 / 80-20 Balance',
          paragraphs: [
            'Brands that post only "Buy Now!" discounts quickly lose followers. Strong strategies follow the 80/20 rule: roughly 80% of posts educate, entertain, inspire, or build community, while about 20% directly promote products or offers.',
          ],
          callout: {
            title: 'Sample Content Pillars for a Local Bakery',
            body: '1. Educate (baking tips & ingredient origins) · 2. Behind the Scenes (morning oven routines & staff introductions) · 3. Social Proof (customer unboxing & honest reviews) · 4. Promote (weekend combo menus & pre-order links).',
            tone: 'example',
          },
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Audience personas clarify who you speak to, while content pillars keep your feed balanced, consistent, and valuable.',
        summaryMs:
          'Persona audiens menjelaskan kepada siapa anda bercakap, manakala tonggak kandungan memastikan suapan anda seimbang, konsisten, dan bernilai.',
        terms: [
          {
            term: 'Buyer Persona',
            malay: 'Persona Pembeli',
            explanation: 'A detailed representation of your ideal customer’s goals, habits, and challenges.',
          },
          {
            term: 'Content Pillar',
            malay: 'Tonggak Kandungan',
            explanation: 'A core recurring topic category that anchors a brand’s social media calendar.',
          },
        ],
      },
      keyTakeaways: [
        'Always define who you are talking to before deciding what to post.',
        'Aim for ~80% value-driven content and ~20% direct promotional offers.',
      ],
    },
    {
      id: 'organic-vs-paid',
      number: 4,
      title: 'Organic Marketing vs Paid Social Advertising',
      shortTitle: 'Organic vs Paid',
      estimatedMinutes: 7,
      summary:
        'Compare free community-building posts with paid targeted ads, and learn how smart brands combine both.',
      sections: [
        {
          heading: 'Understanding the Difference',
          paragraphs: [
            'Organic social media marketing refers to unpaid content shared on a profile to nurture followers, build trust, and encourage word-of-mouth sharing. Paid social advertising involves paying the platform (e.g., Meta Ads Manager, TikTok Ads) to display sponsored messages to precisely targeted users beyond your existing followers.',
          ],
          visualId: 'social-organic-vs-paid',
          visualCaption: 'Side-by-side comparison of Organic Social Marketing and Paid Social Advertising across cost, reach, targeting, and timeline.',
        },
        {
          heading: 'When to Combine Organic and Paid',
          paragraphs: [
            'Think of organic content as your credibility foundation and paid ads as your amplifier. Test ideas organically first: if a Reel or post earns unusually high saves, shares, or comments, boost it as a paid ad to reach thousands of similar buyers faster.',
          ],
          steps: [
            { step: 'Step 1 — Test Organically', detail: 'Publish 3–4 creative angles without spend to see which message resonates naturally.' },
            { step: 'Step 2 — Spot Winners', detail: 'Identify the post with the highest watch time, share rate, or click intent.' },
            { step: 'Step 3 — Amplify with Ads', detail: 'Promote the winning creative to warm audiences or lookalike groups.' },
            { step: 'Step 4 — Retarget', detail: 'Show a gentle reminder ad with a review or offer to people who visited your site but did not purchase.' },
          ],
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Organic marketing builds long-term trust for free, while paid ads deliver immediate, scalable reach with exact targeting.',
        summaryMs:
          'Pemasaran organik membina kepercayaan jangka panjang secara percuma, manakala iklan berbayar memberikan capaian pantas dan berskala dengan penyasaran tepat.',
        terms: [
          {
            term: 'Organic Reach',
            malay: 'Capaian Organik',
            explanation: 'Number of unique users who see your post without paid promotion.',
          },
          {
            term: 'Retargeting',
            malay: 'Penyasaran Semula',
            explanation: 'Showing paid ads to people who already interacted with your profile or visited your website.',
          },
        ],
      },
      keyTakeaways: [
        'Use organic posts to test messages and build trust; use paid ads to scale winners fast.',
        'Retargeting campaigns typically convert better than cold ads because viewers already know your brand.',
      ],
    },
    {
      id: 'engagement-and-awareness',
      number: 5,
      title: 'Social Media Engagement & Building Brand Awareness',
      shortTitle: 'Engagement & Brand',
      estimatedMinutes: 6,
      summary:
        'Learn how saves, shares, comments, and consistent voice elevate algorithm reach and brand memory.',
      sections: [
        {
          heading: 'Why Engagement Signals Matter More Than Likes',
          paragraphs: [
            'Modern social algorithms treat a simple like as a weak signal. Deeper actions—comments, shares to friends, saves for later, and full video completions—tell the platform your post is genuinely valuable and deserves wider distribution.',
          ],
          bulletPoints: [
            { label: 'Saves', detail: 'Triggered by checklists, recipes, carousels, and step-by-step guides people want to revisit.' },
            { label: 'Shares', detail: 'Triggered by relatable humor, helpful news, or surprising statistics people send to peers.' },
            { label: 'Comments', detail: 'Triggered by open questions, respectful debates, and "Which one do you pick?" polls.' },
            { label: 'Direct Messages (DMs)', detail: 'Strongest commercial signal—customers asking price, sizing, or delivery availability.' },
          ],
        },
        {
          heading: 'Consistent Brand Awareness',
          paragraphs: [
            'Brand awareness grows when people recognize your tone, visual colors, and core message even before reading your username. Duolingo builds instant recognition through bold owl storytelling and humor; Apple maintains minimalism and calm product focus across every frame.',
          ],
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Saves, shares, and meaningful comments strengthen algorithmic visibility far more than passive likes.',
        summaryMs:
          'Simpanan (saves), perkongsian (shares), dan komen bermakna menguatkan keterlihatan algoritma jauh lebih berkesan berbanding tanda suka semata-mata.',
        terms: [
          {
            term: 'Engagement Rate',
            malay: 'Kadar Penglibatan',
            explanation: 'Percentage of viewers or followers who actively interact with a piece of content.',
          },
          {
            term: 'Brand Voice',
            malay: 'Nada Suara Jenama',
            explanation: 'The consistent personality and language style a brand uses in captions and replies.',
          },
        ],
      },
      keyTakeaways: [
        'Design posts specifically to earn saves, shares, or thoughtful comments.',
        'Reply promptly to comments and DMs to strengthen community loyalty.',
      ],
    },
    {
      id: 'campaign-planning',
      number: 6,
      title: 'Social Media Campaign Planning',
      shortTitle: 'Campaign Planning',
      estimatedMinutes: 7,
      summary:
        'Follow a repeatable 6-step blueprint to plan, launch, optimize, and report a complete social media campaign.',
      sections: [
        {
          heading: 'What Makes a Campaign Different from Daily Posting',
          paragraphs: [
            'Daily posting keeps a brand visible all year. A campaign is a focused, time-bound push built around a specific goal—such as launching a new product, celebrating Raya promotions, or recruiting 500 workshop registrants within three weeks.',
          ],
          visualId: 'social-campaign-flow',
          visualCaption: 'Six-stage social media campaign planning workflow from SMART goal setting to post-campaign evaluation.',
        },
        {
          heading: 'Setting SMART Campaign Objectives',
          paragraphs: [
            'Avoid vague goals like "get more followers." Instead, frame objectives so every team member can judge success objectively: Specific, Measurable, Achievable, Relevant, and Time-bound.',
          ],
          callout: {
            title: 'Example SMART Objective',
            body: '"Generate 250 student registrations for the Digital Career Webinar through Instagram Reels and TikTok ads within 14 days at a cost below RM8 per registration."',
            tone: 'tip',
          },
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Successful campaigns unite one SMART objective, a defined audience, cohesive creative assets, and clear tracking metrics over a set timeframe.',
        summaryMs:
          'Kempen yang berjaya menggabungkan satu objektif SMART, audiens yang jelas, bahan kreatif yang selaras, dan metrik penjejakan dalam tempoh yang ditetapkan.',
        terms: [
          {
            term: 'SMART Goal',
            malay: 'Matlamat SMART',
            explanation: 'An objective that is Specific, Measurable, Achievable, Relevant, and Time-bound.',
          },
          {
            term: 'Call-to-Action (CTA)',
            malay: 'Seruan Tindakan',
            explanation: 'A clear instruction telling the audience what to do next, such as "Shop Now" or "Register Free".',
          },
        ],
      },
      keyTakeaways: [
        'Every campaign needs a single primary objective before creative work begins.',
        'Include a brief buffer for testing creative variations during the first 3 days.',
      ],
    },
    {
      id: 'influencer-marketing',
      number: 7,
      title: 'Influencer Marketing & Creator Partnerships',
      shortTitle: 'Influencer Marketing',
      estimatedMinutes: 6,
      summary:
        'Understand creator tiers, how to vet authentic audiences, and how to structure fair collaborations.',
      sections: [
        {
          heading: 'Why Audiences Trust Creators',
          paragraphs: [
            'Influencer marketing partners brands with creators who have already earned trust inside specific niches—gaming, skincare, tech reviews, halal food, or campus life. Recommendations feel closer to a friend’s honest advice than a corporate commercial.',
          ],
          bulletPoints: [
            { label: 'Nano-Influencers (1K–10K)', detail: 'Small, highly loyal niche communities with strong engagement and affordable collaboration terms.' },
            { label: 'Micro-Influencers (10K–100K)', detail: 'Balanced reach and credibility; ideal for product trials and local SME campaigns.' },
            { label: 'Macro-Influencers (100K–1M)', detail: 'Wide visibility for major launches, often higher fees and broader audience mix.' },
            { label: 'Mega / Celebrity (1M+)', detail: 'Mass national awareness best suited for flagship brands with substantial budgets.' },
          ],
        },
        {
          heading: 'Avoiding Fake Followers and Poor Fit',
          paragraphs: [
            'Always inspect comment quality, audience geography, and engagement consistency instead of judging by follower count alone. A local bakery in Johor Bahru benefits far more from a micro-creator with 8,000 local food lovers than a distant lifestyle account with 200,000 inactive followers.',
          ],
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Audience trust and relevance matter more than raw follower count. Nano and micro creators often deliver higher conversion efficiency for SMEs.',
        summaryMs:
          'Kepercayaan dan kesesuaian audiens lebih penting daripada jumlah pengikut semata-mata. Pencipta nano dan mikro selalunya memberi kadar penukaran lebih cekap untuk PKS.',
        terms: [
          {
            term: 'Micro-Influencer',
            malay: 'Pempengaruh Mikro',
            explanation: 'A creator with roughly 10,000 to 100,000 followers known for focused niche authority.',
          },
          {
            term: 'Sponsored Disclosure',
            malay: 'Pendedahan Tajaan',
            explanation: 'Honest labeling (e.g., #Ad or Paid Partnership) confirming a brand compensated the creator.',
          },
        ],
      },
      keyTakeaways: [
        'Evaluate engagement quality and audience location before signing any creator.',
        'Always require clear creative briefs and honest sponsored disclosures.',
      ],
    },
    {
      id: 'advertising-metrics-challenges',
      number: 8,
      title: 'Social Media Advertising, Metrics & Key Challenges',
      shortTitle: 'Ads, Metrics & Risks',
      estimatedMinutes: 8,
      summary:
        'Learn how ad auctions work, measure performance with the right KPIs, and avoid common social media pitfalls.',
      sections: [
        {
          heading: 'How Social Media Ad Platforms Work',
          paragraphs: [
            'Platforms like Meta Ads and TikTok Ads allocate ad space through real-time auctions combining your bid, estimated action rate, and ad quality. Even a modest budget can outperform a giant competitor if your video hook holds attention and your offer matches the audience.',
          ],
          bulletPoints: [
            { label: 'Reach vs. Impressions', detail: 'Reach counts unique individuals who saw your ad; impressions count total views including repeats.' },
            { label: 'CTR (Click-Through Rate)', detail: 'Percentage of impressions that resulted in a click to your link or profile.' },
            { label: 'CPC / CPM', detail: 'Cost Per Click (CPC) tracks efficiency for traffic; Cost Per 1,000 Impressions (CPM) measures awareness cost.' },
            { label: 'ROAS (Return on Ad Spend)', detail: 'Revenue generated per RM1 or $1 spent on ads. Example: RM5,000 revenue / RM1,000 spend = 5.0x ROAS.' },
          ],
        },
        {
          heading: 'Common Social Media Marketing Challenges',
          paragraphs: [
            'Social teams regularly confront shifting algorithms, rising ad costs during festive seasons, comment moderation crises, and creative burnout. Sustainable brands prepare calm escalation protocols, diversify into email lists and websites (owned media), and batch-produce content in advance.',
          ],
          callout: {
            title: 'Never Ignore Negative Comments Silently',
            body: 'Acknowledge valid issues politely in public, move personal order details to DM, and document the resolution. Fair handling often wins more trust from onlookers than perfection.',
            tone: 'warning',
          },
        },
      ],
      commonMistakes: [
        'Chasing vanity metrics like total likes instead of clicks, leads, or sales.',
        'Posting inconsistently for two weeks and disappearing for a month.',
        'Boosting posts without defining a landing page or follow-up process.',
        'Using copyrighted music commercially inside paid business advertisements.',
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Measure social media using business-relevant metrics (CTR, CPC, ROAS) rather than vanity numbers alone, and prepare for algorithm shifts.',
        summaryMs:
          'Ukur media sosial menggunakan metrik perniagaan (CTR, CPC, ROAS) berbanding angka populariti semata-mata, dan bersedia menghadapi perubahan algoritma.',
        terms: [
          {
            term: 'ROAS (Return on Ad Spend)',
            malay: 'Pulangan Perbelanjaan Iklan',
            explanation: 'Total sales revenue earned divided by the amount spent on advertising.',
          },
          {
            term: 'Impressions',
            malay: 'Tera / Paparan',
            explanation: 'Total number of times content was displayed on screen, including repeat views by the same user.',
          },
        ],
      },
      keyTakeaways: [
        'Match KPIs to goals: CPM/Reach for awareness, CTR/CPC for traffic, ROAS/Conversions for sales.',
        'Build owned assets like an email list and website so your brand never relies solely on rented social algorithms.',
      ],
    },
  ],
  caseStudies: [
    {
      title: 'Khairul Aming’s Sambal Nyet Launch Strategy',
      industry: 'FMCG & Culinary Content',
      scenario: 'A Malaysian food creator turned decades-long trust earned from free Ramadan cooking videos into a high-demand physical bottled sambal brand.',
      challenge: 'Launch a new food brand with zero traditional TV or billboard budget while maintaining overwhelming repeat demand.',
      strategy: [
        'Consistently produced concise, mouth-watering vertical recipe videos building authentic daily rapport.',
        'Shared transparent behind-the-scenes updates from factory hygiene checks to packaging logistics.',
        'Used clear drop times on Instagram Stories and Shopee Live to create focused purchase urgency.',
      ],
      outcome: 'Repeatedly sold out production batches within minutes and grew into a widely studied Southeast Asian social commerce benchmark.',
      lesson: 'Community trust built through generous educational content lowers customer acquisition costs drastically during product launches.',
    },
  ],
  glossary: [
    { term: 'Algorithm', malayTerm: 'Algoritma', definition: 'Automated system ranking which posts appear in each user’s feed.', example: 'TikTok’s algorithm recommends videos based on watch time and replays.' },
    { term: 'Brand Awareness', malayTerm: 'Kesedaran Jenama', definition: 'Extent to which consumers recognize and recall a brand.', example: 'Running broad Reels ads introduces a new cafe to local students.' },
    { term: 'CTR (Click-Through Rate)', malayTerm: 'Kadar Klik Lalu', definition: 'Clicks divided by impressions, expressed as a percentage.', example: '20 clicks from 1,000 impressions equals a 2.0% CTR.' },
    { term: 'Engagement Rate', malayTerm: 'Kadar Penglibatan', definition: 'Interactions (likes, comments, shares, saves) relative to reach or followers.', example: 'Carousel guides often earn higher saves than static flyers.' },
    { term: 'Impressions', malayTerm: 'Paparan', definition: 'Total times content appeared on a screen, including repeats.', example: 'One viewer seeing an ad three times generates 3 impressions.' },
    { term: 'Reach', malayTerm: 'Capaian', definition: 'Total unique individuals who saw a post or ad.', example: 'Reach is always equal to or lower than impressions.' },
    { term: 'Retargeting', malayTerm: 'Penyasaran Semula', definition: 'Advertising to people who previously engaged with a brand.', example: 'Showing a 10% reminder ad to cart abandoners.' },
    { term: 'ROAS', malayTerm: 'Pulangan Perbelanjaan Iklan', definition: 'Revenue earned per unit of currency spent on ads.', example: 'RM4,000 sales from RM1,000 ad spend = 4.0x ROAS.' },
    { term: 'UGC (User-Generated Content)', malayTerm: 'Kandungan Janaan Pengguna', definition: 'Authentic photos or videos created by real customers.', example: 'Reposting a student’s coffee review on Instagram Stories.' },
  ],
  quiz: [
    {
      id: 'm1-q1',
      moduleId: 'social-media',
      type: 'mcq',
      question: 'Which platform is generally BEST suited for B2B thought leadership, recruitment, and corporate partnerships?',
      options: ['Pinterest', 'LinkedIn', 'TikTok', 'Snapchat'],
      correctIndex: 1,
      explanation: 'LinkedIn focuses on professional networking, industry insights, B2B decision-makers, and career recruitment.',
      difficulty: 'Core',
    },
    {
      id: 'm1-q2',
      moduleId: 'social-media',
      type: 'true_false',
      question: 'True or False: Reach counts total times a post is displayed on screen, including repeat views by the same person.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False. Impressions count total displays including repeats; Reach counts unique individuals.',
      difficulty: 'Core',
    },
    {
      id: 'm1-q3',
      moduleId: 'social-media',
      type: 'mcq',
      question: 'Under the recommended 80/20 social content guideline, roughly what share of posts should educate, entertain, or build community?',
      options: ['20%', '50%', '80%', '100%'],
      correctIndex: 2,
      explanation: 'About 80% of content should deliver genuine value (educate, entertain, inspire) while ~20% promotes products directly.',
      difficulty: 'Core',
    },
    {
      id: 'm1-q4',
      moduleId: 'social-media',
      type: 'mcq',
      question: 'A business spends RM1,000 on Instagram ads and generates RM4,500 in tracked sales. What is the ROAS?',
      options: ['1.0x', '3.5x', '4.5x', '45%'],
      correctIndex: 2,
      explanation: 'ROAS = Revenue / Ad Spend = RM4,500 / RM1,000 = 4.5x.',
      difficulty: 'Applied',
    },
    {
      id: 'm1-q5',
      moduleId: 'social-media',
      type: 'true_false',
      question: 'True or False: Micro-influencers often deliver stronger niche trust and engagement rates for local SMEs than celebrity accounts.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True. Smaller niche creators maintain closer relationships with focused audiences, driving better trust and cost efficiency.',
      difficulty: 'Applied',
    },
    {
      id: 'm1-q6',
      moduleId: 'social-media',
      type: 'mcq',
      question: 'Which engagement action usually signals the highest intent to revisit educational social media content later?',
      options: ['Scrolling quickly', 'Saving the post', 'Ignoring the caption', 'Viewing once'],
      correctIndex: 1,
      explanation: 'Saving a post indicates the user values it enough to keep as a reference, sending a strong positive signal to the algorithm.',
      difficulty: 'Core',
    },
    {
      id: 'm1-q7',
      moduleId: 'social-media',
      type: 'mcq',
      question: 'Which tactic allows a brand to show a follow-up reminder ad specifically to people who already visited its website?',
      options: ['Cold targeting', 'Retargeting', 'Hashtag stuffing', 'Manual spamming'],
      correctIndex: 1,
      explanation: 'Retargeting reconnects with warm prospects who previously interacted with your website, app, or social profile.',
      difficulty: 'Applied',
    },
    {
      id: 'm1-q8',
      moduleId: 'social-media',
      type: 'true_false',
      question: 'True or False: Every small business must post daily on all seven major social media platforms to succeed.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False. Focusing deeply on 2–3 platforms where your target audience actually spends time produces far stronger results.',
      difficulty: 'Core',
    },
  ],
};
