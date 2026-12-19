import { MODULE_ACCENTS, MODULE_IMAGES } from '../../lib/moduleStyles';
import type { LearningModule } from '../../types/curriculum';

export const module3WebsiteMarketing: LearningModule = {
  id: 'website-marketing',
  scope: 'module-3',
  number: 3,
  title: 'Website Marketing',
  shortTitle: 'Website Marketing',
  subtitle: 'Landing Pages, CTAs, Lead Generation, Conversion & Mobile UX',
  description:
    'Learn how websites convert curious visitors into qualified leads and paying customers through focused landing pages, persuasive CTAs, friction-free checkout flows, and mobile optimization.',
  updatedLabel: 'Updated Dec 2026',
  heroImage: MODULE_IMAGES[3],
  accent: MODULE_ACCENTS[3],
  learningObjectives: [
    'Explain why a business website serves as the permanent hub of digital marketing.',
    'Differentiate between informational business websites and transactional e-commerce websites.',
    'Design focused landing pages featuring clear value propositions, social proof, and compelling CTAs.',
    'Calculate conversion rates and map how visitors progress through a website conversion funnel.',
    'Identify key mobile-friendliness and speed factors influencing customer trust and sales.',
  ],
  introduction: [
    'Social media platforms are rented neighborhoods where rules change overnight. Your website is the digital headquarters you own outright—open 24 hours a day, completely under your control, and designed to guide visitors smoothly from curiosity to action.',
    'Website marketing combines attracting the right visitors (traffic) with structuring pages clearly enough that those visitors enquire, sign up, or buy (conversion).',
  ],
  chapters: [
    {
      id: 'importance-and-types',
      number: 1,
      title: 'Importance of Websites: Business vs E-commerce Sites',
      shortTitle: 'Website Types',
      estimatedMinutes: 7,
      summary:
        'Understand the strategic role of owned websites and compare informational business sites against transactional e-commerce stores.',
      sections: [
        {
          heading: 'Why Every Modern Brand Needs a Website',
          paragraphs: [
            'Before trusting a new clinic, training center, or clothing store, customers routinely search the brand’s name on Google. A professional website builds instant credibility, answers recurring questions automatically, captures leads into an email list, and provides full analytics ownership.',
          ],
          visualId: 'website-types-comparison',
          visualCaption: 'Comparison of Business (Lead-Generation) Websites vs E-commerce (Online Store) Websites.',
        },
        {
          heading: 'Driving Qualified Website Traffic',
          paragraphs: [
            'Traffic means visitors arriving on your pages. Quality matters far more than sheer volume: 500 genuinely interested shoppers outperform 10,000 random clicks. Core traffic sources include Organic Search (SEO), Social Media links, Email Newsletters, Paid Search/Social Ads, and Referral links from partner sites.',
          ],
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Business websites build trust and capture enquiries, while e-commerce websites enable complete online browsing, payment, and order fulfillment.',
        summaryMs:
          'Laman web perniagaan membina kepercayaan dan mengumpul pertanyaan, manakala laman web e-dagang membolehkan pelanggan melayari produk, membayar, dan menerima pesanan dalam talian.',
        terms: [
          {
            term: 'E-commerce Website',
            malay: 'Laman Web E-dagang',
            explanation: 'An online storefront with product catalogs, shopping carts, and payment gateways.',
          },
          {
            term: 'Website Traffic',
            malay: 'Trafik Laman Web',
            explanation: 'The volume of visitors landing on and navigating through your web pages.',
          },
        ],
      },
      keyTakeaways: [
        'Choose your website structure around your primary goal: generating enquiries or processing direct orders.',
        'Qualified visitor intent beats vanity traffic volume every time.',
      ],
    },
    {
      id: 'landing-pages-and-ctas',
      number: 2,
      title: 'Landing Pages & High-Converting Calls-to-Action (CTA)',
      shortTitle: 'Landing Pages & CTA',
      estimatedMinutes: 7,
      summary:
        'Dissect the anatomy of a persuasive landing page and craft specific, action-oriented CTAs that drive clicks.',
      sections: [
        {
          heading: 'Homepage vs. Dedicated Landing Page',
          paragraphs: [
            'A homepage introduces everything your company offers to many types of visitors. A landing page is a focused destination linked to a single campaign or ad—with distractions removed and one unmistakable action.',
          ],
          visualId: 'website-landing-anatomy',
          visualCaption: 'Annotated anatomy of a high-converting landing page above and below the fold.',
        },
        {
          heading: 'Writing Better Calls-to-Action (CTAs)',
          paragraphs: [
            'Weak buttons say "Submit" or "Click Here." Strong CTAs state the exact benefit the visitor receives immediately after clicking: "Download Free Syllabus," "Claim 15% Welcome Code," or "Book a Free 15-Minute Demo."',
          ],
          callout: {
            title: 'Contrast and Whitespace Rule',
            body: 'Give your primary CTA button generous padding, a distinct accent color reserved for action, and short reassuring micro-copy nearby (e.g., "No credit card required").',
            tone: 'tip',
          },
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Landing pages focus on one offer with zero clutter, guiding visitors directly toward a clear, benefit-driven Call-to-Action button.',
        summaryMs:
          'Halaman pendaratan menumpukan kepada satu tawaran tanpa gangguan, membimbing pelawat terus ke butang Seruan Tindakan (CTA) yang jelas.',
        terms: [
          {
            term: 'Landing Page',
            malay: 'Halaman Pendaratan',
            explanation: 'A standalone campaign page designed to convert visitors around one focused goal.',
          },
          {
            term: 'Value Proposition',
            malay: 'Cadangan Nilai',
            explanation: 'A concise headline explaining what you offer, who it helps, and why it is worth choosing.',
          },
        ],
      },
      keyTakeaways: [
        'One landing page = one audience = one core offer = one primary CTA.',
        'Replace vague labels like "Submit" with outcome-focused action verbs.',
      ],
    },
    {
      id: 'lead-gen-and-conversion',
      number: 3,
      title: 'Lead Generation, Conversion Rate & Website Funnel',
      shortTitle: 'Leads & Conversion',
      estimatedMinutes: 8,
      summary:
        'Learn how customers progress from first visit to purchase, and calculate conversion rates accurately.',
      sections: [
        {
          heading: 'How Customers Move From Discovery to Purchase',
          paragraphs: [
            'Every website acts like a sequence of gates. Visitors land on an informative page, browse products, add an item to cart, enter shipping details, and complete payment. Each drop-off reveals friction you can fix.',
          ],
          visualId: 'website-conversion-funnel',
          visualCaption: 'Illustrative e-commerce conversion funnel showing visitor drop-offs from initial visit to completed order.',
        },
        {
          heading: 'Calculating Conversion Rate',
          paragraphs: [
            'Conversion Rate (%) = (Number of Completed Actions ÷ Total Visitors) × 100. For example, if 2,000 visitors visit a product page and 60 complete a purchase, the conversion rate is (60 ÷ 2,000) × 100 = 3.0%. Even raising this rate from 2% to 3% increases sales by 50% without spending an extra ringgit on ads!',
          ],
          bulletPoints: [
            { label: 'Shorten Forms', detail: 'Ask only for essential fields (e.g., Name + Email) to lift lead submission rates.' },
            { label: 'Display Trust Proof', detail: 'Add real customer reviews, return policies, secure payment icons (FPX/Visa/Mastercard), and contact details.' },
            { label: 'Clarify Total Costs Early', detail: 'Unexpected high shipping fees at checkout are a leading cause of cart abandonment.' },
          ],
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Improving conversion rate unlocks more sales from the exact same traffic by removing friction, clarifying costs, and proving trustworthiness.',
        summaryMs:
          'Meningkatkan kadar penukaran menjana lebih banyak jualan daripada trafik yang sama dengan mengurangkan halangan, menjelaskan kos, dan membina kepercayaan.',
        terms: [
          {
            term: 'Conversion Rate',
            malay: 'Kadar Penukaran',
            explanation: 'Percentage of website visitors who complete a desired goal such as buying or registering.',
          },
          {
            term: 'Cart Abandonment',
            malay: 'Pengabaian Troli',
            explanation: 'When shoppers add items to their online cart but leave before paying.',
          },
        ],
      },
      keyTakeaways: [
        'Small improvements in conversion rate multiply total revenue across all traffic channels.',
        'Be transparent about shipping, delivery times, and return rules early.',
      ],
    },
    {
      id: 'ux-mobile-optimization',
      number: 4,
      title: 'User Experience, Mobile-Friendly Optimization & Promotion',
      shortTitle: 'UX & Mobile Speed',
      estimatedMinutes: 7,
      summary:
        'Ensure fast page loads, thumb-friendly mobile layouts, and ongoing promotion strategies that keep visitors coming back.',
      sections: [
        {
          heading: 'Why Mobile-Friendly Design Is Non-Negotiable',
          paragraphs: [
            'In Malaysia and globally, the vast majority of social ad clicks and local Google searches occur on smartphones. A website that forces pinching, zooming, or tiny button taps immediately loses impatient shoppers.',
          ],
          visualId: 'website-mobile-comparison',
          visualCaption: 'Visual comparison contrasting a cluttered non-mobile layout against a clean thumb-friendly mobile storefront.',
        },
        {
          heading: 'Website Optimization & Promotion Checklist',
          paragraphs: [
            'Technical polish supports marketing performance: compressing large images, enabling HTTPS security, streamlining navigation, and fixing broken links reduce bounce rates and boost Google rankings.',
          ],
          bulletPoints: [
            { label: 'Fast Loading Speed', detail: 'Target under 2.5–3 seconds by resizing and compressing product photos.' },
            { label: 'Clear Navigation', detail: 'Keep primary menus concise (5–7 items) with logical dropdown grouping.' },
            { label: 'Multi-Channel Promotion', detail: 'Link your site in social bios, email signatures, Google Business Profile, QR menus, and packaging inserts.' },
          ],
        },
      ],
      commonMistakes: [
        'Sending paid social ads to a generic homepage instead of a matching landing page.',
        'Uploading massive 8MB unoptimized photos that slow mobile loading to a crawl.',
        'Hiding prices, shipping policies, or contact info behind multiple confusing clicks.',
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Fast, readable, mobile-friendly pages earn higher trust and better search visibility across every marketing channel.',
        summaryMs:
          'Halaman yang pantas, mudah dibaca, dan mesra mudah alih meraih kepercayaan lebih tinggi serta keterlihatan carian lebih baik.',
        terms: [
          {
            term: 'User Experience (UX)',
            malay: 'Pengalaman Pengguna',
            explanation: 'How easy, pleasant, and efficient a visitor feels while navigating a website.',
          },
          {
            term: 'HTTPS / SSL',
            malay: 'Protokol Keselamatan HTTPS',
            explanation: 'Encryption padlock ensuring customer passwords and payment details stay protected.',
          },
        ],
      },
      keyTakeaways: [
        'Always inspect and test every checkout or enquiry form on a real smartphone first.',
        'Speed, clarity, and security directly protect both SEO rankings and sales conversion.',
      ],
    },
  ],
  caseStudies: [
    {
      title: 'AirAsia MOVE Direct Website & Booking Funnel',
      industry: 'Travel & Aviation E-commerce',
      scenario: 'Competing against third-party travel aggregators while keeping ticket booking fast during massive zero-fare promotions.',
      challenge: 'Handle huge spikes in mobile traffic while reducing booking drop-offs during seat and baggage add-on steps.',
      strategy: [
        'Streamlined date selection and clear fare tiers right on the opening hero screen.',
        'Highlighted transparent base prices alongside optional value bundles.',
        'Promoted seamless mobile-first checkout with multiple local payment methods (FPX, cards, e-wallets).',
      ],
      outcome: 'Turned its direct site and app into one of ASEAN’s highest-volume travel e-commerce ecosystems.',
      lesson: 'Reducing steps and friction during high-intent booking turns massive traffic spikes into completed revenue.',
    },
  ],
  glossary: [
    { term: 'Bounce Rate', malayTerm: 'Kadar Lantunan', definition: 'Percentage of sessions leaving after viewing only one page without interaction.', example: 'Slow page load times frequently cause high bounce rates.' },
    { term: 'Conversion Rate', malayTerm: 'Kadar Penukaran', definition: 'Completed goals divided by total visitors × 100.', example: '30 orders / 1,000 visits = 3% conversion rate.' },
    { term: 'CTA (Call-to-Action)', malayTerm: 'Seruan Tindakan', definition: 'Button or link prompting the next step.', example: '"Start Free Trial" or "Order Now".' },
    { term: 'Landing Page', malayTerm: 'Halaman Pendaratan', definition: 'Standalone page crafted for one focused campaign.', example: 'A dedicated webinar sign-up page linked from a TikTok ad.' },
    { term: 'Lead Generation', malayTerm: 'Penjanaan Prospek', definition: 'Capturing interest details of potential customers.', example: 'Collecting enquiry forms for a renovation quote.' },
  ],
  quiz: [
    {
      id: 'm3-q1',
      moduleId: 'website-marketing',
      type: 'mcq',
      question: 'A product page receives 1,500 visitors and generates 45 completed purchases. What is the conversion rate?',
      options: ['1.5%', '3.0%', '4.5%', '33%'],
      correctIndex: 1,
      explanation: 'Conversion Rate = (45 ÷ 1,500) × 100 = 3.0%.',
      difficulty: 'Applied',
    },
    {
      id: 'm3-q2',
      moduleId: 'website-marketing',
      type: 'true_false',
      question: 'True or False: Sending paid campaign traffic to a dedicated landing page usually converts better than sending everyone to a busy homepage.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True. Dedicated landing pages match the ad message closely and remove competing navigation distractions.',
      difficulty: 'Core',
    },
    {
      id: 'm3-q3',
      moduleId: 'website-marketing',
      type: 'mcq',
      question: 'Which Call-to-Action button copy is MOST effective on a software demo landing page?',
      options: ['Submit', 'Click', 'Book My Free 15-Min Demo', 'Enter Info'],
      correctIndex: 2,
      explanation: 'Specific, benefit-driven CTAs reduce uncertainty and clarify exactly what happens next.',
      difficulty: 'Core',
    },
    {
      id: 'm3-q4',
      moduleId: 'website-marketing',
      type: 'mcq',
      question: 'What is one of the most common causes of e-commerce cart abandonment during checkout?',
      options: [
        'Fast loading speed',
        'Unexpected high shipping fees revealed at the final step',
        'Clear product photos',
        'Offering local payment options',
      ],
      correctIndex: 1,
      explanation: 'Surprise shipping fees or mandatory lengthy account forms make shoppers leave right before paying.',
      difficulty: 'Applied',
    },
    {
      id: 'm3-q5',
      moduleId: 'website-marketing',
      type: 'true_false',
      question: 'True or False: Large uncompressed images improve mobile SEO and user experience.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False. Heavy unoptimized images slow down mobile page loading, hurting both conversions and search rankings.',
      difficulty: 'Core',
    },
    {
      id: 'm3-q6',
      moduleId: 'website-marketing',
      type: 'mcq',
      question: 'What is the main difference between an informational business website and an e-commerce website?',
      options: [
        'E-commerce sites never need mobile optimization',
        'Business websites typically focus on trust and lead enquiries, while e-commerce sites process direct online payments',
        'Business websites cannot rank on Google',
        'There is no difference at all',
      ],
      correctIndex: 1,
      explanation: 'E-commerce adds catalogs, carts, inventory tracking, and online payment checkout directly on the website.',
      difficulty: 'Core',
    },
  ],
};
