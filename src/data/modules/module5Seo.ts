import { MODULE_ACCENTS, MODULE_IMAGES } from '../../lib/moduleStyles';
import type { LearningModule } from '../../types/curriculum';

export const module5Seo: LearningModule = {
  id: 'seo',
  scope: 'module-5',
  number: 5,
  title: 'SEO (Search Engine Optimization)',
  shortTitle: 'SEO',
  subtitle: 'Crawling, Indexing, On-Page, Off-Page, Technical & Local SEO',
  description:
    'Understand how Google discovers, evaluates, and ranks web pages—and learn practical keyword research, meta tags, link building, technical audits, and article optimization.',
  updatedLabel: 'Updated Dec 2026',
  heroImage: MODULE_IMAGES[5],
  accent: MODULE_ACCENTS[5],
  learningObjectives: [
    'Explain how search engines crawl, index, and rank web pages for relevant queries.',
    'Differentiate between organic search results and paid search ads on a Google SERP.',
    'Apply On-Page, Off-Page, Technical, Local, and Mobile SEO practices accurately.',
    'Conduct keyword research grounded in user search intent.',
    'Optimize a sample article with clean meta titles, descriptions, headings, and internal links.',
  ],
  introduction: [
    'Every day, millions of people open Google and type exact questions about what they need right now—"best waterproof running shoes," "halal cafe near KL Sentral," or "how to register a small business in Malaysia." Search Engine Optimization (SEO) helps your website appear prominently in those free organic results.',
    'Unlike paid search ads that vanish the moment your budget pauses, strong SEO builds sustainable, high-intent traffic over months and years.',
  ],
  chapters: [
    {
      id: 'how-search-engines-work',
      number: 1,
      title: 'How Search Engines Work: Crawling, Indexing & Ranking',
      shortTitle: 'How Google Works',
      estimatedMinutes: 7,
      summary:
        'Follow the three-step process search engines use to discover pages, store them in a massive library, and order results.',
      sections: [
        {
          heading: 'Crawling, Indexing & Ranking Explained',
          paragraphs: [
            'Search engines operate like super-fast librarians. First, automated bots (spiders/crawlers) follow links across the web to discover new and updated pages. Next, they analyze text, headings, images, and context to file those pages inside a giant index. Finally, whenever someone types a query, ranking algorithms order the most helpful, authoritative pages on Page 1.',
          ],
          visualId: 'seo-crawling-indexing',
          visualCaption: 'Three-stage search engine lifecycle: Crawling, Indexing, and Ranking.',
        },
        {
          heading: 'Organic Search vs. Paid Search on a SERP',
          paragraphs: [
            'A Search Engine Results Page (SERP) typically places Sponsored paid ads at the very top (charged per click via Google Ads), followed by organic listings earned through relevance and SEO quality, plus Local Map Packs for nearby queries.',
          ],
          visualId: 'seo-serp-preview',
          visualCaption: 'Annotated Google SERP preview contrasting Sponsored Ads, Local Map Pack, and Organic SEO Results.',
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Google crawls pages via links, indexes their content, and ranks the most relevant and trustworthy pages organically.',
        summaryMs:
          'Google merangkak halaman melalui pautan, mengindeks kandungannya, dan menyusun kedudukan halaman yang paling relevan serta dipercayai secara organik.',
        terms: [
          {
            term: 'Crawling',
            malay: 'Perangkakan Web',
            explanation: 'Automated discovery of web pages by search engine bots following hyperlinks.',
          },
          {
            term: 'Indexing',
            malay: 'Pengindeksan',
            explanation: 'Analyzing and storing discovered web pages inside Google’s searchable database.',
          },
          {
            term: 'SERP',
            malay: 'Halaman Keputusan Enjin Carian',
            explanation: 'Search Engine Results Page displayed right after a user enters a query.',
          },
        ],
      },
      keyTakeaways: [
        'If a page cannot be crawled or indexed, it cannot rank—no matter how well written it is.',
        'Organic results earn trust and free clicks; paid search delivers immediate top visibility for a fee.',
      ],
    },
    {
      id: 'pillars-of-seo',
      number: 2,
      title: 'On-Page, Off-Page, Technical, Local & Mobile SEO',
      shortTitle: 'SEO Pillars',
      estimatedMinutes: 8,
      summary:
        'Break SEO into its core practical pillars so you know exactly what to optimize inside and outside your website.',
      sections: [
        {
          heading: 'The Five Practical Pillars of SEO',
          paragraphs: [
            'SEO combines content quality, external reputation, technical health, geographic relevance, and smartphone usability.',
          ],
          bulletPoints: [
            { label: 'On-Page SEO', detail: 'Optimizing visible elements on the page: title tags, meta descriptions, H1/H2 headings, keyword usage, internal links, and image alt text.' },
            { label: 'Off-Page SEO', detail: 'Building external credibility through quality backlinks from reputable websites, digital PR, and brand mentions.' },
            { label: 'Technical SEO', detail: 'Improving site speed, HTTPS security, mobile responsiveness, XML sitemaps, clean URLs, and fixing crawl errors/broken links.' },
            { label: 'Local SEO', detail: 'Optimizing Google Business Profile, accurate address/hours, local citations, and customer reviews for "near me" searches.' },
            { label: 'Mobile SEO', detail: 'Ensuring pages look sharp and load quickly on smartphones because Google uses mobile-first indexing.' },
          ],
        },
        {
          heading: 'Backlinks, Internal Links & External Links',
          paragraphs: [
            'Internal links connect related pages inside your own website, guiding both readers and crawlers to important content. External links cite authoritative references. Backlinks are links from *other* websites pointing to yours—acting like trusted votes of confidence.',
          ],
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'On-Page SEO optimizes your words and tags, Technical SEO keeps the site fast and crawlable, and Off-Page SEO builds external authority via backlinks.',
        summaryMs:
          'SEO Pada Halaman mengoptimumkan teks dan tag, SEO Teknikal memastikan laman pantas dan mudah dirangkak, manakala SEO Luar Halaman membina kewibawaan melalui pautan balik.',
        terms: [
          {
            term: 'Backlink',
            malay: 'Pautan Balik',
            explanation: 'A hyperlink from an external website pointing to your page, signaling authority and trust.',
          },
          {
            term: 'Alt Text',
            malay: 'Teks Alternatif Imej',
            explanation: 'Short description attached to images helping screen readers and search engines understand visuals.',
          },
        ],
      },
      keyTakeaways: [
        'One backlink from a trusted university or news site outweighs dozens of spammy directory links.',
        'Google primarily evaluates the mobile version of your site (mobile-first indexing).',
      ],
    },
    {
      id: 'keyword-research-intent',
      number: 3,
      title: 'Keyword Research, Search Intent & Article Optimization',
      shortTitle: 'Keywords & Content',
      estimatedMinutes: 8,
      summary:
        'Match content directly to user search intent and follow a worked example optimizing an article for a target keyword.',
      sections: [
        {
          heading: 'Four Types of Search Intent',
          paragraphs: [
            'Before choosing a keyword, ask *why* the person typed it. Google ranks pages that satisfy the searcher’s underlying goal.',
          ],
          visualId: 'seo-keyword-research',
          visualCaption: 'Sample keyword research table comparing search volume, competition, and search intent.',
        },
        {
          heading: 'Practical Worked Example: Optimizing a Blog Article',
          paragraphs: [
            'Below is an annotated comparison showing how a vague, unoptimized article transforms into a well-structured, SEO-ready page targeting the long-tail keyword "best ergonomic study chair Malaysia".',
          ],
          visualId: 'seo-article-optimization',
          visualCaption: 'Annotated article checklist showing URL slug, Meta Title, Meta Description, H1/H2 structure, and internal links.',
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Long-tail keywords combined with accurate search intent help smaller websites rank faster and attract higher-converting visitors.',
        summaryMs:
          'Kata kunci berekor panjang digabungkan dengan niat carian yang tepat membantu laman web kecil mendapat kedudukan lebih cepat dan menarik pelawat berkualiti.',
        terms: [
          {
            term: 'Search Intent',
            malay: 'Niat Carian',
            explanation: 'The real reason behind a search query: to learn, visit a brand, compare, or buy.',
          },
          {
            term: 'Long-Tail Keyword',
            malay: 'Kata Kunci Ekor Panjang',
            explanation: 'More specific 3–5 word search phrase with lower competition and stronger buying intent.',
          },
        ],
      },
      keyTakeaways: [
        'Always align article format (guide, comparison, product page) with the dominant search intent.',
        'Include your target keyword naturally in the Title Tag, H1, URL slug, and opening paragraph—never stuff it awkwardly.',
      ],
    },
    {
      id: 'seo-tools-metrics-mistakes',
      number: 4,
      title: 'Essential SEO Tools, Measurement & Common Mistakes',
      shortTitle: 'SEO Tools & Audit',
      estimatedMinutes: 7,
      summary:
        'Use Google Search Console, Keyword Planner, and Google Analytics to diagnose performance and avoid ranking penalties.',
      sections: [
        {
          heading: 'Three Free Google SEO Tools Every Student Should Know',
          paragraphs: [
            'You do not need expensive enterprise software to begin optimizing websites professionally. Start with Google’s own free suite:',
          ],
          bulletPoints: [
            { label: 'Google Search Console (GSC)', detail: 'Shows which search queries bring impressions and clicks, average rankings, indexing coverage, and mobile/crawl errors.' },
            { label: 'Google Keyword Planner', detail: 'Helps estimate monthly search volume ranges, discover related keyword ideas, and gauge competition.' },
            { label: 'Google Analytics (GA4)', detail: 'Measures what visitors do *after* arriving—engaged sessions, pages read, and conversions generated.' },
          ],
        },
        {
          heading: 'Measuring SEO Progress Honestly',
          paragraphs: [
            'SEO is a medium- to long-term investment (typically 3–6+ months for competitive keywords). Track organic clicks, ranking positions for priority terms, organic conversion rates, and referring domains.',
          ],
        },
      ],
      commonMistakes: [
        'Keyword stuffing—repeating the exact same phrase unnaturally until readers leave.',
        'Buying cheap spam backlinks that violate Google’s spam policies.',
        'Forgetting meta titles and descriptions, leaving weak auto-generated snippets.',
        'Publishing duplicate thin pages with little original value.',
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Monitor indexing and search queries in Google Search Console, discover opportunities in Keyword Planner, and verify conversions in GA4.',
        summaryMs:
          'Pantau pengindeksan dan pertanyaan carian di Google Search Console, cari peluang dalam Keyword Planner, dan sahkan penukaran dalam GA4.',
        terms: [
          {
            term: 'Meta Description',
            malay: 'Penerangan Meta',
            explanation: 'Short summary snippet under the blue link in search results encouraging users to click.',
          },
          {
            term: 'Keyword Stuffing',
            malay: 'Lambakan Kata Kunci',
            explanation: 'Spammy practice of over-repeating keywords awkwardly, which harms readability and rankings.',
          },
        ],
      },
      keyTakeaways: [
        'Combine Google Search Console (visibility before the click) with GA4 (behavior after the click).',
        'Write first for human helpfulness, then refine titles, structure, and links for search clarity.',
      ],
    },
  ],
  caseStudies: [
    {
      title: 'Local Dental Clinic Ranking via Local SEO',
      industry: 'Healthcare & Local Services',
      scenario: 'A neighborhood dental clinic in Petaling Jaya struggled to compete with big clinic chains on paid ads.',
      challenge: 'Win consistent local patient bookings without spending heavily on recurring PPC clicks.',
      strategy: [
        'Completed and verified its Google Business Profile with clinic photos, operating hours, and transparent service lists.',
        'Encouraged satisfied patients to share honest reviews highlighting specific treatments.',
        'Published helpful FAQ pages targeting long-tail local queries such as "scaling and polishing price Petaling Jaya".',
      ],
      outcome: 'Earned top-3 Local Map Pack visibility and increased steady monthly appointment enquiries.',
      lesson: 'Local SEO levels the playing field for neighborhood businesses serving nearby customers.',
    },
  ],
  glossary: [
    { term: 'Backlink', malayTerm: 'Pautan Balik', definition: 'Link from another site pointing to your page.', example: 'A news article linking to your original study.' },
    { term: 'Crawling', malayTerm: 'Perangkakan', definition: 'Process where bots discover pages via links.', example: 'Googlebot scanning new blog posts automatically.' },
    { term: 'Indexing', malayTerm: 'Pengindeksan', definition: 'Storing analyzed pages in the search engine database.', example: 'Checking index status in Google Search Console.' },
    { term: 'Local SEO', malayTerm: 'SEO Tempatan', definition: 'Optimizing visibility for location-specific searches.', example: 'Ranking inside Google Maps for "bakery near me".' },
    { term: 'Meta Title', malayTerm: 'Tajuk Meta', definition: 'Clickable headline shown in search results.', example: 'Keeping titles around 50–60 characters for clean display.' },
    { term: 'Search Intent', malayTerm: 'Niat Carian', definition: 'Underlying goal behind a typed query.', example: 'Informational ("what is SEO") vs Transactional ("buy laptop").' },
  ],
  quiz: [
    {
      id: 'm5-q1',
      moduleId: 'seo',
      type: 'mcq',
      question: 'What is the correct order of the three core stages in how search engines work?',
      options: [
        'Ranking → Crawling → Indexing',
        'Indexing → Ranking → Crawling',
        'Crawling → Indexing → Ranking',
        'Clicking → Buying → Indexing',
      ],
      correctIndex: 2,
      explanation: 'Search engines first crawl pages, then index their content, and finally rank them when users search.',
      difficulty: 'Core',
    },
    {
      id: 'm5-q2',
      moduleId: 'seo',
      type: 'true_false',
      question: 'True or False: Backlinks are hyperlinks pointing from your website out to external reference websites.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False. Backlinks are inbound links coming FROM other websites TO your website; links going out are external links.',
      difficulty: 'Core',
    },
    {
      id: 'm5-q3',
      moduleId: 'seo',
      type: 'mcq',
      question: 'Which free tool tells you directly which Google search queries generated impressions, clicks, and indexing errors on your website?',
      options: ['Canva', 'Google Search Console', 'PowerPoint', 'Photoshop'],
      correctIndex: 1,
      explanation: 'Google Search Console reports organic queries, average positions, clicks, and technical indexing health.',
      difficulty: 'Core',
    },
    {
      id: 'm5-q4',
      moduleId: 'seo',
      type: 'mcq',
      question: 'Which keyword is the BEST example of a specific long-tail keyword with strong purchase intent?',
      options: ['shoes', 'running', 'waterproof trail running shoes size 9', 'sport'],
      correctIndex: 2,
      explanation: 'Long-tail phrases are longer, more specific, less competitive, and indicate a clearer intent to buy.',
      difficulty: 'Applied',
    },
    {
      id: 'm5-q5',
      moduleId: 'seo',
      type: 'true_false',
      question: 'True or False: Stuffing your target keyword 40 times in one short paragraph helps your website rank higher safely.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False. Keyword stuffing damages user readability and violates search quality guidelines.',
      difficulty: 'Core',
    },
    {
      id: 'm5-q6',
      moduleId: 'seo',
      type: 'mcq',
      question: 'Optimizing Google Business Profile, accurate address details, and customer reviews is primarily part of:',
      options: ['Print advertising', 'Local SEO', 'Podcast marketing', 'Email automation'],
      correctIndex: 1,
      explanation: 'Local SEO helps physical businesses appear in Google Maps and "near me" searches.',
      difficulty: 'Core',
    },
  ],
};
