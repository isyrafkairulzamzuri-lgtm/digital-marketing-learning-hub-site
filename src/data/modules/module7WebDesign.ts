import { MODULE_ACCENTS } from '../../lib/moduleStyles';
import type { LearningModule } from '../../types/curriculum';

export const module7WebDesign: LearningModule = {
  id: 'web-design',
  scope: 'module-7',
  number: 7,
  title: 'Web Design',
  shortTitle: 'Web Design',
  subtitle: 'UI/UX Principles, Wireframes, Responsive Layouts & Accessibility',
  description:
    'Learn how thoughtful layouts, navigation, color theory, readable typography, responsive mobile-first grids, accessibility standards, and clean wireframes shape customer trust and buying decisions.',
  updatedLabel: 'Updated Dec 2026',
  coverSvgType: 'webdesign',
  accent: MODULE_ACCENTS[7],
  learningObjectives: [
    'Distinguish clearly between User Interface (UI) design and User Experience (UX) design.',
    'Apply core web design principles: hierarchy, consistency, contrast, proximity, and simplicity.',
    'Compare effective and ineffective website layouts, navigation menus, and e-commerce product pages.',
    'Explain responsive design, mobile-first workflows, and WCAG accessibility fundamentals.',
    'Sketch low-fidelity wireframes and select suitable modern design tools like Figma.',
  ],
  introduction: [
    'Research consistently shows that visitors judge a website’s credibility within milliseconds—based heavily on visual design, readability, and ease of navigation. Even a great product fails to sell online if the storefront feels messy, outdated, or confusing on a phone.',
    'Web design sits at the bridge between aesthetics and psychology: making interfaces attractive *and* effortless to understand so every visitor feels confident taking action.',
  ],
  chapters: [
    {
      id: 'ui-ux-and-principles',
      number: 1,
      title: 'Principles of Good Web Design: UI vs UX',
      shortTitle: 'UI/UX & Principles',
      estimatedMinutes: 7,
      summary:
        'Understand how UI and UX complement each other and inspect a visual comparison of good vs. bad website design.',
      sections: [
        {
          heading: 'User Interface (UI) vs. User Experience (UX)',
          paragraphs: [
            'Think of a cafe: UX is how easily customers locate the counter, understand the menu, find comfortable seating, and receive their order smoothly. UI is the typography on the menu board, color palette, lighting, and cup styling. Great web design unites both.',
          ],
          bulletPoints: [
            { label: 'Simplicity & Focus', detail: 'Every extra popup or competing banner makes users hesitate. Remove anything that does not support the goal.' },
            { label: 'Visual Hierarchy', detail: 'Headlines lead, supporting summaries clarify, and primary buttons draw immediate focus.' },
            { label: 'Consistency', detail: 'Keep navigation links, button shapes, icons, and color meanings identical across every page.' },
            { label: 'Fast Feedback', detail: 'Show clear hover states, loading indicators, and confirmation notices right after user clicks.' },
          ],
        },
        {
          heading: 'Visual Comparison: Bad vs. Good Website Design',
          paragraphs: [
            'Compare how navigation clarity, contrast, balanced whitespace, and focused headlines immediately raise perceived trustworthiness.',
          ],
          visualId: 'webdesign-good-vs-bad',
          visualCaption: 'Side-by-side layout comparison contrasting a cluttered low-trust page against a clean high-trust design.',
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'UI shapes how a website looks, while UX shapes how smoothly it feels to use. Both work together to build instant customer trust.',
        summaryMs:
          'UI membentuk rupa laman web, manakala UX membentuk betapa lancarnya ia digunakan. Kedua-duanya bekerjasama membina kepercayaan pelanggan serta-merta.',
        terms: [
          {
            term: 'UI (User Interface)',
            malay: 'Antara Muka Pengguna',
            explanation: 'Visual layout elements including buttons, colors, typography, icons, and spacing.',
          },
          {
            term: 'UX (User Experience)',
            malay: 'Pengalaman Pengguna',
            explanation: 'Overall ease, clarity, and satisfaction someone feels while completing tasks on a website.',
          },
        ],
      },
      keyTakeaways: [
        'Good design is rarely noticed as decoration—it simply feels effortless and trustworthy.',
        'Confusing navigation drives visitors away faster than missing visual effects.',
      ],
    },
    {
      id: 'layout-navigation-color-type',
      number: 2,
      title: 'Navigation, Color Theory, Typography & Accessibility',
      shortTitle: 'Color, Type & Access',
      estimatedMinutes: 7,
      summary:
        'Apply the 60-30-10 color rule, comfortable reading line lengths, intuitive navigation, and inclusive accessibility habits.',
      sections: [
        {
          heading: 'Color Balance & Readable Typography',
          paragraphs: [
            'Follow the 60-30-10 rule: 60% calm neutral background, 30% structural surface panels/borders, and 10% purposeful brand accent reserved for buttons and key highlights. Keep body prose around 15–16px with generous line-height (1.5–1.7) and 60–75 characters per line so reading stays effortless.',
          ],
          visualId: 'webdesign-color-typography',
          visualCaption: 'Visual illustration of the 60-30-10 web color allocation and balanced reading hierarchy.',
        },
        {
          heading: 'Website Accessibility (Designing for Everyone)',
          paragraphs: [
            'Accessible websites serve learners and shoppers with visual, hearing, motor, or cognitive differences—and improve usability for *all* visitors in bright sunlight or on small phones.',
          ],
          bulletPoints: [
            { label: 'WCAG Contrast Ratio', detail: 'Ensure normal body text achieves at least 4.5:1 contrast against its background.' },
            { label: 'Never Use Color Alone', detail: 'Pair red/green states with explicit icons or text labels (e.g., "Error" or "Completed").' },
            { label: 'Keyboard & Focus Rings', detail: 'Make menus, links, and forms navigable via keyboard Tab keys with visible focus outlines.' },
            { label: 'Descriptive Alt Text', detail: 'Write meaningful alt descriptions on product photos for screen readers.' },
          ],
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Balanced color ratios, readable fonts, clear contrast, and inclusive accessibility make websites welcoming and credible for every visitor.',
        summaryMs:
          'Nisbah warna seimbang, fon mudah dibaca, kontras jelas, dan kebolehcapaian inklusif menjadikan laman web mesra serta diyakini semua pelawat.',
        terms: [
          {
            term: 'Accessibility',
            malay: 'Kebolehcapaian',
            explanation: 'Designing digital products so people of all abilities can perceive, navigate, and interact comfortably.',
          },
          {
            term: 'Contrast Ratio',
            malay: 'Nisbah Kontras',
            explanation: 'Measurable brightness difference between foreground text and its background surface.',
          },
        ],
      },
      keyTakeaways: [
        'Reserve your brightest accent color primarily for buttons and active interactive cues.',
        'Accessible contrast and alt text simultaneously support inclusion and SEO.',
      ],
    },
    {
      id: 'responsive-wireframes-ecommerce',
      number: 3,
      title: 'Responsive Design, Wireframes, E-commerce & Tools',
      shortTitle: 'Wireframes & Tools',
      estimatedMinutes: 8,
      summary:
        'Plan page structures with wireframes before decorating, build mobile-first responsive grids, and inspect ideal e-commerce layouts.',
      sections: [
        {
          heading: 'What Wireframes Are and Why Designers Start Simple',
          paragraphs: [
            'A wireframe is a grayscale structural blueprint created *before* picking colors or photography. It lets teams agree quickly on content order, navigation, and button placement without wasting hours polishing the wrong layout.',
          ],
          visualId: 'webdesign-wireframe',
          visualCaption: 'Responsive desktop and mobile wireframe blueprint illustrating fluid column stacking and touch-friendly controls.',
        },
        {
          heading: 'High-Trust E-commerce Product Page Anatomy',
          paragraphs: [
            'Effective online stores answer every buyer doubt on a single clean product view: clear multi-angle photos, visible price, honest stock/delivery info, size selector, prominent "Add to Cart" button, genuine reviews, and easy return details.',
          ],
          visualId: 'webdesign-ecommerce-anatomy',
          visualCaption: 'Annotated e-commerce product page layout highlighting trust and conversion elements.',
        },
        {
          heading: 'Popular Web Design & Prototyping Tools',
          paragraphs: [
            'Modern teams design and hand off interactive prototypes using Figma (collaborative browser-based UI/UX standard), Webflow/Framer (visual responsive publishing), Shopify (turnkey e-commerce), and WordPress + Elementor/Blocks (content-heavy SME sites).',
          ],
        },
      ],
      commonMistakes: [
        'Designing exclusively for huge desktop monitors and ignoring phone screen stacking.',
        'Skipping wireframes and immediately jumping into decorative animations.',
        'Using tiny low-contrast gray text on white cards that strains eyes.',
        'Auto-playing noisy videos or stacking intrusive arrival popups.',
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Wireframe structure first, design mobile-first for responsive screens, and build e-commerce pages centered on buyer clarity and trust.',
        summaryMs:
          'Rangka struktur menggunakan wireframe terlebih dahulu, reka mengikut pendekatan mudah alih dahulu, dan bina halaman e-dagang yang menumpukan kepada kejelasan serta kepercayaan pembeli.',
        terms: [
          {
            term: 'Wireframe',
            malay: 'Rangka Wayar',
            explanation: 'Low-fidelity structural sketch outlining page layout before colors and visuals are added.',
          },
          {
            term: 'Responsive Design',
            malay: 'Reka Bentuk Responsif',
            explanation: 'Web layout that adapts fluidly across desktop, tablet, and smartphone screen sizes.',
          },
        ],
      },
      keyTakeaways: [
        'Structure before decoration: wireframe content hierarchy before choosing final colors.',
        'Mobile-first design forces clarity because smaller screens expose unnecessary clutter immediately.',
      ],
    },
  ],
  caseStudies: [
    {
      title: 'Shopee Mobile-First Storefront Experience',
      industry: 'Southeast Asian E-commerce Marketplace',
      scenario: 'Serving millions of smartphone-first shoppers across diverse network speeds and device sizes.',
      challenge: 'Organize thousands of product categories, promotions, and checkout steps without overwhelming thumb navigation.',
      strategy: [
        'Anchored primary discovery destinations (Home, Mall, Live, Notifications, Me) in a consistent bottom thumb bar.',
        'Kept product cards scannable with crisp image ratios, price clarity, ratings, and sold counts.',
        'Displayed transparent voucher tags, shipping protection, and local e-wallet checkout options.',
      ],
      outcome: 'Established intuitive daily browsing habits across Malaysia and neighboring markets.',
      lesson: 'Familiar, predictable mobile navigation reduces friction and boosts repeat purchasing.',
    },
  ],
  glossary: [
    { term: 'Accessibility', malayTerm: 'Kebolehcapaian', definition: 'Making websites usable for people with diverse abilities.', example: 'Maintaining ≥4.5:1 text contrast and alt descriptions.' },
    { term: 'Mobile-First Design', malayTerm: 'Reka Bentuk Mudah Alih Dahulu', definition: 'Designing layouts for small smartphone screens first before scaling upward.', example: 'Single-column mobile card stack expanding to 3 columns on desktop.' },
    { term: 'Responsive Design', malayTerm: 'Reka Bentuk Responsif', definition: 'Adapting layout grids fluidly across screen widths.', example: 'Fluid CSS grids resizing cleanly on tablets and laptops.' },
    { term: 'UI (User Interface)', malayTerm: 'Antara Muka Pengguna', definition: 'Visual elements users see and tap.', example: 'Buttons, typography, colors, and icon styles.' },
    { term: 'UX (User Experience)', malayTerm: 'Pengalaman Pengguna', definition: 'Overall smoothness and satisfaction while achieving a goal.', example: 'Checking out in 3 quick steps without confusion.' },
    { term: 'Wireframe', malayTerm: 'Rangka Wayar', definition: 'Simplified blueprint outlining layout and hierarchy.', example: 'Sketching boxes for header, hero, features, and footer.' },
  ],
  quiz: [
    {
      id: 'm7-q1',
      moduleId: 'web-design',
      type: 'mcq',
      question: 'Which statement accurately describes the difference between UI and UX?',
      options: [
        'UI is about backend servers; UX is about logos',
        'UI focuses on visual interface styling; UX focuses on the overall ease and satisfaction of using the site',
        'They are completely unrelated professions',
        'UX only applies to printed brochures',
      ],
      correctIndex: 1,
      explanation: 'UI covers visual styling (colors, fonts, buttons), while UX shapes navigation clarity, flow, and user satisfaction.',
      difficulty: 'Core',
    },
    {
      id: 'm7-q2',
      moduleId: 'web-design',
      type: 'true_false',
      question: 'True or False: A wireframe should be filled with final photographs, animations, and finished brand gradients before testing layout structure.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False. Wireframes intentionally stay simple and grayscale so teams evaluate hierarchy and structure without visual distraction.',
      difficulty: 'Core',
    },
    {
      id: 'm7-q3',
      moduleId: 'web-design',
      type: 'mcq',
      question: 'Under the 60-30-10 color rule in web design, how much of the interface should use the primary action accent color?',
      options: ['60%', '30%', '10%', '90%'],
      correctIndex: 2,
      explanation: 'Reserving roughly 10% for high-contrast accents ensures buttons and important highlights stand out cleanly.',
      difficulty: 'Core',
    },
    {
      id: 'm7-q4',
      moduleId: 'web-design',
      type: 'mcq',
      question: 'What is the minimum recommended WCAG contrast ratio for normal body text against its background?',
      options: ['1.5:1', '2.0:1', '4.5:1', '10:1'],
      correctIndex: 2,
      explanation: 'A 4.5:1 ratio ensures comfortable readability for low-vision users and bright outdoor screens.',
      difficulty: 'Applied',
    },
    {
      id: 'm7-q5',
      moduleId: 'web-design',
      type: 'true_false',
      question: 'True or False: Responsive web design adapts fluidly across desktop, tablet, and smartphone screens.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True. Responsive grids reorganize columns, images, and navigation menus smoothly for every viewport size.',
      difficulty: 'Core',
    },
    {
      id: 'm7-q6',
      moduleId: 'web-design',
      type: 'mcq',
      question: 'Why should interactive states like "Success" or "Error" never rely on red or green color alone?',
      options: [
        'Because color-blind users may not distinguish red and green without paired text labels or icons',
        'Because browsers cannot display green',
        'Because text labels slow down websites',
        'Because mobile screens are black and white',
      ],
      correctIndex: 0,
      explanation: 'Pairing color with explicit text labels and icons guarantees accessibility for everyone.',
      difficulty: 'Applied',
    },
  ],
};
