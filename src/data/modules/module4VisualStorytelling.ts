import { MODULE_ACCENTS, MODULE_IMAGES } from '../../lib/moduleStyles';
import type { LearningModule } from '../../types/curriculum';

export const module4VisualStorytelling: LearningModule = {
  id: 'visual-storytelling',
  scope: 'module-4',
  number: 4,
  title: 'Visual Storytelling',
  shortTitle: 'Visual Storytelling',
  subtitle: 'Color Psychology, Typography, Product Photography, Infographics & Video',
  description:
    'Discover how color, typography, framing, product photography, before-and-after layouts, infographics, and video storyboards trigger emotion and stop scrolling thumbs.',
  updatedLabel: 'Updated Dec 2026',
  heroImage: MODULE_IMAGES[4],
  accent: MODULE_ACCENTS[4],
  learningObjectives: [
    'Explain how visual elements communicate brand meaning faster than plain text.',
    'Apply color psychology and legible typography pairings purposefully in marketing assets.',
    'Critique before-and-after marketing designs to identify visual hierarchy improvements.',
    'Plan short video storyboards and data-driven infographics that simplify complex ideas.',
    'Maintain cohesive brand identity across social ads, posters, packaging, and web pages.',
  ],
  introduction: [
    'Human beings process images dramatically faster than walls of text. Within less than half a second on a smartphone feed, shoppers form an instant impression of whether your brand looks trustworthy, affordable, luxurious, energetic, or unprofessional.',
    'Visual storytelling combines graphic design fundamentals with marketing strategy so every color, font, camera angle, and whitespace margin works together to make your message unforgettable.',
  ],
  chapters: [
    {
      id: 'elements-and-color',
      number: 1,
      title: 'Elements of Visual Communication & Color Psychology',
      shortTitle: 'Color & Emotion',
      estimatedMinutes: 7,
      summary:
        'Explore the core elements of design and learn how color palettes shape emotional perception across industries.',
      sections: [
        {
          heading: 'Six Core Elements of Visual Design',
          paragraphs: [
            'Every marketing graphic balances six building blocks: Hierarchy (what the eye sees first), Contrast (difference separating elements), Balance (visual weight distribution), Alignment (invisible grids creating order), Whitespace (breathing room), and Repetition (consistency building brand recognition).',
          ],
        },
        {
          heading: 'Understanding Colors and Customer Emotions',
          paragraphs: [
            'Colors carry strong cultural and psychological associations. Remember to pair color cues with clear words and symbols so accessibility remains high for color-blind readers.',
          ],
          visualId: 'visual-color-psychology',
          visualCaption: 'Reference chart mapping six marketing color families to emotional cues and real-world industry examples.',
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Colors set emotional expectations before a single headline is read. Combine intentional hues with strong hierarchy and whitespace.',
        summaryMs:
          'Warna membentuk jangkaan emosi sebelum satu tajuk utama dibaca. Gabungkan pilihan warna yang tepat dengan hierarki jelas dan ruang kosong.',
        terms: [
          {
            term: 'Visual Hierarchy',
            malay: 'Hierarki Visual',
            explanation: 'Arranging elements by size, weight, and contrast so readers naturally view the most important message first.',
          },
          {
            term: 'Whitespace',
            malay: 'Ruang Kosong',
            explanation: 'Uncluttered breathing space around text and images that improves clarity and premium perception.',
          },
        ],
      },
      keyTakeaways: [
        'Whitespace is not wasted space—it makes the main message stand out effortlessly.',
        'Limit most designs to 1 dominant color, 1 supporting neutral, and 1 sharp action accent.',
      ],
    },
    {
      id: 'typography-and-before-after',
      number: 2,
      title: 'Typography & Before-and-After Design Analysis',
      shortTitle: 'Typography & Layouts',
      estimatedMinutes: 8,
      summary:
        'Pair readable display and body fonts effectively, and compare weak cluttered flyers against clear high-converting designs.',
      sections: [
        {
          heading: 'Typography Sets the Tone of Voice',
          paragraphs: [
            'Fonts have personality: Serif fonts feel classic, academic, or luxurious; geometric Sans-Serif fonts feel modern, crisp, and approachable; Monospace fonts signal precision and data. Stick to at most two font families per brand to stay cohesive.',
          ],
          visualId: 'visual-typography-pairing',
          visualCaption: 'Examples of effective display and body typography pairings tailored to distinct brand personalities.',
        },
        {
          heading: 'Before-and-After Marketing Design Breakdown',
          paragraphs: [
            'Look closely at why the redesigned ad attracts more eyes and clicks: a single clear headline, generous breathing room, crisp contrast, and one unmistakable CTA button replace competing colors and cramped text.',
          ],
          visualId: 'visual-before-after',
          visualCaption: 'Side-by-side comparison demonstrating how visual hierarchy, contrast, and whitespace transform a marketing ad.',
        },
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Clear typography pairing and disciplined spacing instantly separate amateur flyers from trustworthy, scroll-stopping campaigns.',
        summaryMs:
          'Padanan tipografi yang jelas dan susunan ruang yang berdisiplin serta-merta membezakan risalah amatur daripada kempen profesional yang meyakinkan.',
        terms: [
          {
            term: 'Typography',
            malay: 'Tipografi',
            explanation: 'The art of choosing and arranging fonts, sizes, weights, and spacing for readability and tone.',
          },
          {
            term: 'Contrast',
            malay: 'Kontras',
            explanation: 'Visual difference between light/dark, large/small, or foreground/background elements.',
          },
        ],
      },
      keyTakeaways: [
        'Use maximum 2 font families per campaign and keep contrast high for effortless mobile reading.',
        'Remove unnecessary stickers and competing shouty bursts so the core offer leads immediately.',
      ],
    },
    {
      id: 'photography-identity-video',
      number: 3,
      title: 'Photography, Brand Consistency, Infographics & Video Storyboards',
      shortTitle: 'Photo, Video & Data',
      estimatedMinutes: 8,
      summary:
        'Plan cohesive product shots, simplify stats with infographics, and map short video campaigns using a 4-frame storyboard.',
      sections: [
        {
          heading: 'Product Photography & Visual Consistency',
          paragraphs: [
            'Customers cannot touch products online, so photography carries the burden of proof. Pair clean studio packshots (plain background showing details accurately) with lifestyle shots (showing real people enjoying the product in context). Consistent lighting and color grading make your brand instantly recognizable across every channel.',
          ],
        },
        {
          heading: 'Four-Frame Video Campaign Storyboard',
          paragraphs: [
            'Before turning on a camera or smartphone, sketch four quick frames: Hook (grab attention in 2 seconds), Context/Problem (show why it matters), Product Reveal/Proof (demonstrate value visually), and Clear CTA (tell viewers what to do next).',
          ],
          visualId: 'visual-storyboard',
          visualCaption: 'Annotated 4-frame storyboard blueprint for a 15-second vertical product video campaign.',
        },
        {
          heading: 'Infographics & Measuring Visual Effectiveness',
          paragraphs: [
            'Infographics convert intimidating statistics or step-by-step processes into scannable visuals people love saving and sharing. Evaluate visual performance using thumb-stop rate (3-second video views), average watch duration, save/share counts, ad CTR, and brand recall surveys.',
          ],
        },
      ],
      commonMistakes: [
        'Using dark, blurry, poorly lit smartphone photos with messy backgrounds.',
        'Squeezing tiny paragraphs of text inside a square Instagram graphic.',
        'Switching fonts, logo colors, and filter styles randomly every single week.',
      ],
      bilingualSummary: {
        titleEn: 'Bilingual Quick Summary',
        titleMs: 'Ringkasan Dwibahasa',
        summaryEn:
          'Plan visuals with intention: combine clear product photography, consistent brand identity, scannable infographics, and hook-first video storyboards.',
        summaryMs:
          'Rancang visual dengan teliti: gabungkan fotografi produk yang jelas, identiti jenama konsisten, infografik mudah imbas, dan papan cerita video yang bermula dengan tarikan pantas.',
        terms: [
          {
            term: 'Storyboard',
            malay: 'Papan Cerita',
            explanation: 'A sequence of rough sketches showing key shots, captions, and timing before filming a video.',
          },
          {
            term: 'Brand Identity',
            malay: 'Identiti Jenama',
            explanation: 'Consistent visual system—logo, palette, fonts, and photography style—representing a company.',
          },
        ],
      },
      keyTakeaways: [
        'Win the first 2 seconds of any video with movement, a bold question, or immediate product payoff.',
        'Consistent visual identity builds cumulative trust every time customers encounter your brand.',
      ],
    },
  ],
  caseStudies: [
    {
      title: 'Apple “Shot on iPhone” Visual Campaign',
      industry: 'Consumer Technology',
      scenario: 'Demonstrating camera quality against spec-heavy competitors listing megapixels and sensor numbers.',
      challenge: 'Make technical camera improvements emotionally understandable to everyday buyers.',
      strategy: [
        'Showcased breathtaking real-world customer photos across billboards, video ads, and Instagram.',
        'Let authentic lighting, emotion, and simplicity speak without crowded technical jargon.',
      ],
      outcome: 'Turned technical capability into a globally admired creative badge powered by user-generated storytelling.',
      lesson: 'Showing real outcomes visually persuades far faster than reciting technical specifications.',
    },
  ],
  glossary: [
    { term: 'Brand Identity', malayTerm: 'Identiti Jenama', definition: 'Consistent visual elements representing a brand.', example: 'Logo, color palette, typography, and photography mood.' },
    { term: 'Infographic', malayTerm: 'Infografik', definition: 'Visual representation combining data, icons, and concise labels.', example: 'A one-page graphic explaining the 5 stages of SEO.' },
    { term: 'Storyboard', malayTerm: 'Papan Cerita', definition: 'Frame-by-frame visual outline created prior to filming.', example: 'Sketching Hook, Problem, Demo, and CTA frames.' },
    { term: 'Visual Hierarchy', malayTerm: 'Hierarki Visual', definition: 'Ordering visual size, weight, and spacing to guide eye flow.', example: 'Headline largest, benefit second, CTA button clearly highlighted.' },
    { term: 'Whitespace', malayTerm: 'Ruang Kosong', definition: 'Empty breathing area improving legibility and focus.', example: 'Leaving generous padding around product headlines.' },
  ],
  quiz: [
    {
      id: 'm4-q1',
      moduleId: 'visual-storytelling',
      type: 'mcq',
      question: 'Why is whitespace important in marketing graphics and advertisements?',
      options: [
        'It makes the ad look unfinished',
        'It reduces clutter, guides eye flow, and makes the main message easier to read',
        'It forces viewers to zoom in',
        'It hides the Call-to-Action button',
      ],
      correctIndex: 1,
      explanation: 'Whitespace provides visual breathing room so headlines, products, and CTAs stand out clearly.',
      difficulty: 'Core',
    },
    {
      id: 'm4-q2',
      moduleId: 'visual-storytelling',
      type: 'true_false',
      question: 'True or False: Using five or six different decorative fonts on one poster helps establish strong brand identity.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False. Stick to at most two complementary font families to preserve clarity and brand consistency.',
      difficulty: 'Core',
    },
    {
      id: 'm4-q3',
      moduleId: 'visual-storytelling',
      type: 'mcq',
      question: 'Which color family is MOST commonly associated with trust, professionalism, and stability in banking and technology brands?',
      options: ['Neon yellow', 'Blue / Deep Navy', 'Bright orange', 'Hot pink'],
      correctIndex: 1,
      explanation: 'Blue and navy evoke reliability, calm professionalism, and trustworthiness.',
      difficulty: 'Core',
    },
    {
      id: 'm4-q4',
      moduleId: 'visual-storytelling',
      type: 'mcq',
      question: 'In a 15-second vertical product video storyboard, what is the role of the first 2 seconds (Frame 1)?',
      options: ['Show long legal terms', 'Deliver a strong visual hook that stops scrolling', 'Display closing credits', 'Repeat the website URL slowly'],
      correctIndex: 1,
      explanation: 'Viewers decide whether to keep watching within the first 2 seconds, so the opening hook is critical.',
      difficulty: 'Applied',
    },
    {
      id: 'm4-q5',
      moduleId: 'visual-storytelling',
      type: 'true_false',
      question: 'True or False: Combining clean studio packshots with lifestyle photography gives online shoppers both accuracy and emotional context.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True. Packshots show exact details while lifestyle imagery helps shoppers imagine using the product.',
      difficulty: 'Core',
    },
    {
      id: 'm4-q6',
      moduleId: 'visual-storytelling',
      type: 'mcq',
      question: 'Which metric specifically indicates whether a short video ad’s opening hook stopped viewers from scrolling?',
      options: ['Thumb-stop / 3-second view rate', 'Shipping cost', 'Server uptime', 'Word count'],
      correctIndex: 0,
      explanation: '3-second view rate (thumb-stop rate) measures how effectively the opening moment captures attention.',
      difficulty: 'Applied',
    },
  ],
};
