import type { ChatAction, FaqItem, Intent } from '@/types';
import { CONTACT, ADDRESS_ONE_LINE } from './contact';
import { MACHINERY_LIST } from './machines';

const ENQUIRY: ChatAction = { kind: 'enquiry', label: 'Send an enquiry' };
const WA: ChatAction = { kind: 'whatsapp', label: 'Chat on WhatsApp' };

export const WELCOME =
  'Hello, I am the APT Assistant. I can answer questions about Aero Platina Technologies Private Limited: our capabilities, machines, quality, customers and how to reach us.';

export const SUGGESTIONS = [
  'What does APT do?',
  'Which machines do you have?',
  'Are you AS9100D certified?',
  'Where are you located?',
  'Request a quote',
];

export const FALLBACK: { answer: string; actions: ChatAction[]; chips: string[] } = {
  answer:
    'I could not find an exact answer to that. Our team can help directly: please send an enquiry, or pick one of the topics below.',
  actions: [ENQUIRY, WA],
  chips: ['What does APT do?', 'Which machines do you have?', 'Contact details'],
};

const machineNames = MACHINERY_LIST.map((m) => `${m.name} (${m.type})`).join('; ');

export const INTENTS: Intent[] = [
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'namaste'],
    answer: 'Hello! How can I help you today?',
    chips: SUGGESTIONS.slice(0, 4),
  },
  {
    id: 'thanks',
    keywords: ['thanks', 'thank you', 'thx', 'great', 'helpful'],
    answer: 'You are welcome. Is there anything else you would like to know about APT?',
    chips: ['Request a quote', 'Contact details'],
  },
  {
    id: 'about',
    keywords: ['about', 'who are you', 'company', 'apt', 'aero platina', 'profile', 'established', 'history', 'msme'],
    answer:
      'Aero Platina Technologies Private Limited (APT) is an AS9100D certified MSME established in 2018. We are known for quality and on-time delivery in aerospace and defence, and are located at the Hi-Tech Defence & Aerospace Park, Devanahalli, Bengaluru.',
    chips: ['Services', 'Certifications', 'Where are you located?'],
    actions: [{ kind: 'link', label: 'About APT', to: '/about' }],
  },
  {
    id: 'certification',
    keywords: ['certification', 'certified', 'certificate', 'as9100', 'as9100d', 'iso', 'quality system', 'anab', 'accreditation'],
    answer:
      'APT is certified to AS9100:2016 (AS9100D) by Novo Star Management Systems Solutions India Pvt Ltd, ANAB accredited. Scope: manufacture and supply of precision machined components and assemblies for aerospace, defence and other industrial applications.',
    actions: [{ kind: 'link', label: 'View certificate', to: '/quality#certificate' }],
    chips: ['Quality policy', 'Inspection equipment'],
  },
  {
    id: 'services',
    keywords: ['services', 'service', 'capabilities', 'capability', 'what do you do', 'what does apt do', 'offer', 'manufacture', 'products', 'precision', 'sub assembly', 'assemblies'],
    answer:
      'APT offers: (1) batch and mass production of high-precision components, assemblies and sub-systems; (2) design and manufacture of tools, jigs and fixtures; (3) CNC programming with SolidCAM in SOLIDWORKS; (4) special processes through qualified local suppliers.',
    actions: [{ kind: 'link', label: 'See services', to: '/capabilities' }],
    chips: ['Tooling', 'CNC programming', 'Special processes'],
  },
  {
    id: 'machinery',
    keywords: ['machine', 'machines', 'machinery', 'cnc', 'vmc', 'equipment', 'haas', 'hyundai', 'maple', 'phillips', 'lathe', '5 axis', '5-axis', 'five axis', 'umc', 'vf-2', 'vf-4', 'vf-5', 'vm 6', 'kf4600', 'dx 200', 'dx200', 'pvm'],
    answer: `APT runs ten CNC machines: ${machineNames}. 5-axis capability is available on the Haas UMC 750 SS and Haas VF-5XT/40.`,
    actions: [
      { kind: 'link', label: 'Machinery list', to: '/infrastructure#machinery' },
      { kind: 'link', label: '360° machine gallery', to: '/infrastructure#machines-360' },
    ],
    chips: ['Inspection equipment', 'Infrastructure'],
  },
  {
    id: 'quality-equipment',
    keywords: ['inspection', 'cmm', 'zeiss', 'measurement', 'metrology', 'quality equipment', 'gauge', 'surface roughness', 'mitutoyo', 'omega', 'vmm'],
    answer:
      'Our quality room includes a Carl Zeiss 3D CMM Contura G2 10/16/6 RDS (CAD-based measurement, CAA calibration), an Omega OPTI-COM VMM 3D optical measuring machine, a Mitutoyo Surftest SJ-210 roughness tester and an ULTIMA M 700 2D height gauge, plus a full set of calibrated gauges.',
    actions: [{ kind: 'link', label: 'Inspection equipment', to: '/infrastructure#inspection' }],
  },
  {
    id: 'special-processes',
    keywords: ['special process', 'special processes', 'anodizing', 'anodising', 'passivation', 'cadmium', 'plating', 'heat treatment', 'alodine', 'chromate', 'nickel', 'welding', 'coating', 'outsourced'],
    answer:
      'Special processes are carried out through qualified local suppliers in and around Bengaluru: heat treatment (case hardening, precipitation hardening), anodizing, passivation, chromate conversion coating, electroless nickel plating, alodine, cadmium plating, welding and more.',
    actions: [{ kind: 'link', label: 'Special processes', to: '/capabilities#special-processes' }],
  },
  {
    id: 'tooling',
    keywords: ['tooling', 'tool', 'jig', 'jigs', 'fixture', 'fixtures', 'template'],
    answer:
      'We design and manufacture machining fixtures, sheet-metal tools, contour and drill templates, modular jigs and main assembly jigs.',
    actions: [{ kind: 'link', label: 'Jigs and fixtures', to: '/capabilities#jigs-fixtures' }],
  },
  {
    id: 'cnc-programming',
    keywords: ['programming', 'solidcam', 'solidworks', 'cam', 'imachining', 'toolpath', 'simulation'],
    answer:
      'CNC programming uses SolidCAM integrated in SOLIDWORKS, including iMachining, 3D and high-speed milling, 5-axis simultaneous milling, CNC turning simulation, a tool path manager and tool simulation, on Lenovo workstations.',
    actions: [{ kind: 'link', label: 'CNC programming', to: '/capabilities#cnc-programming' }],
  },
  {
    id: 'infrastructure',
    keywords: ['infrastructure', 'facility', 'hangar', 'sq ft', 'space', 'expansion', 'land', 'acre', 'ups', 'power', 'storage', 'capacity', 'future'],
    answer:
      'APT operates from a 13,450 sq ft industrial-standard hangar with 5,000+ sq ft of additional floor area ready for immediate use. Future expansion: one more acre of land with potential for 60,000 sq ft hangars. All machines are on UPS backup and materials are stored with high traceability standards.',
    actions: [{ kind: 'link', label: 'Facility', to: '/infrastructure#facility' }],
  },
  {
    id: 'customers',
    keywords: ['customer', 'customers', 'clients', 'client', 'hal', 'isro', 'tata', 'sikorsky', 'wipro', 'aequs', 'heico', 'mahindra', 'zetwerk', 'dynamatic', 'who do you supply', 'references'],
    answer:
      'Major direct customers include Aequs, ISRO, HAL, Wipro, Hubs (a Protolabs company), Ace Inotec, Dynamatic Technologies, Tata Sikorsky, Orluck, Mahindra Aerospace, Spacenex, UniMech, Heico, Universal Alloy Corporation and Zetwerk.',
    actions: [{ kind: 'link', label: 'Customers', to: '/gallery#customers' }],
  },
  {
    id: 'team',
    keywords: ['team', 'leadership', 'management', 'ceo', 'founder', 'president', 'coo', 'cfo', 'director', 'reddy', 'saahith', 'chamaraj', 'venu', 'pragnya', 'who runs', 'people', 'employees'],
    answer:
      'Leadership: Mr. G. Parasurami Reddy (President), Mr. KRM Reddy (Founder and CEO), Mr. Saahith K (COO), Mr. Chamaraj (VP Operations), Mr. Venu Gopala T (MR and QA/QC Head) and Ms. Pragnya K (CFO). The execution team has 40+ experienced professionals.',
    actions: [{ kind: 'link', label: 'Leadership team', to: '/about#leadership' }],
  },
  {
    id: 'training',
    keywords: ['training', 'skills', 'operators', 'iti', 'workforce', 'hands on', 'learn'],
    answer:
      'Training is 80% hands-on and 20% theory, covering CNC machining, programming, operation, maintenance and CMM inspection methods. Operators hold at least an ITI qualification and have a minimum of two years of practical experience.',
    actions: [{ kind: 'link', label: 'Training and skills', to: '/quality#training' }],
  },
  {
    id: 'location',
    keywords: ['location', 'located', 'address', 'where', 'directions', 'map', 'reach', 'devanahalli', 'bangalore', 'bengaluru', 'airport', 'visit'],
    answer: `We are at ${ADDRESS_ONE_LINE}.`,
    actions: [{ kind: 'link', label: 'Open Contact page', to: '/contact' }],
  },
  {
    id: 'contact',
    keywords: ['contact', 'phone', 'call', 'email', 'mail', 'number', 'whatsapp', 'reach you', 'talk', 'human', 'speak'],
    answer: `Phone: ${CONTACT.phoneDisplay}. Email: ${CONTACT.email}. You can also use the enquiry form or WhatsApp.`,
    actions: [
      { kind: 'tel', label: 'Call us' },
      { kind: 'mail', label: 'Email us' },
      WA,
      ENQUIRY,
    ],
  },
  {
    id: 'quote',
    keywords: ['quote', 'quotation', 'rfq', 'price', 'pricing', 'cost', 'estimate', 'order', 'enquiry', 'inquiry', 'proposal'],
    answer:
      'To request a quote, send us your drawing or requirement through the enquiry form. Please include the part description, material and quantity so the team can respond quickly.',
    actions: [ENQUIRY, WA],
  },
  {
    id: 'defence',
    keywords: ['defence', 'defense', 'aerospace', 'aviation', 'aircraft', 'space', 'military', 'work with', 'export', 'oem'],
    answer:
      'Yes. APT supports aerospace, defence and space customers, working to AS9100D requirements with traceability and on-time delivery. Programmes include work for HAL, ISRO and Tata Sikorsky.',
    actions: [ENQUIRY],
  },
  {
    id: 'lead-time',
    keywords: ['lead time', 'delivery', 'turnaround', 'how long', 'timeline', 'schedule', 'days', 'weeks', 'on time'],
    answer:
      'Lead time depends on the part, material, quantity and special processes involved. Please contact us with your requirement and we will confirm a delivery schedule.',
    actions: [ENQUIRY, WA],
  },
  {
    id: 'process',
    keywords: ['process', 'flow', 'workflow', 'how do you work', 'rfq process', 'contract review'],
    answer:
      'Our process flow runs from customer RFQ to contract review, planning, stores, production, final inspection, dispatch and back to the customer.',
    actions: [{ kind: 'link', label: 'Process flow', to: '/capabilities#process-flow' }],
  },
  {
    id: 'mission',
    keywords: ['mission', 'vision', 'values', 'policy'],
    answer:
      'Our mission is to develop and produce high-quality, reliable and innovative manufacturing processes and systems for aerospace, defence and space. Our quality policy commits us to customer satisfaction, continual improvement and cost leadership.',
    actions: [{ kind: 'link', label: 'Mission and vision', to: '/about#mission-vision' }],
  },
  // ADDED: client content
  {
    id: 'industries',
    keywords: ['industry', 'industries', 'sectors', 'sector', 'who do you serve', 'space', 'satellite', 'research', 'aviation', 'capital equipment'],
    answer: 'APT serves aerospace, defence, space and satellite, aviation and aircraft systems, industrial engineering and capital equipment, and research, development and advanced engineering customers.',
    actions: [{ kind: 'link', label: 'Industries served', to: '/gallery#industries-served' }],
  },
  // ADDED: client content
  {
    id: 'engineering-design',
    keywords: ['engineering', 'design', 'cad', 'drawing', 'prototype', 'fmea', 'cfd', 'stress', 'product development', 'design for manufacture'],
    answer: 'APT provides concept development, 2D drawings and 3D CAD modelling, design-for-manufacture and design-for-assembly inputs, prototype development and validation support. Stress analysis, FMEA and CFD analysis are offered where within the agreed technical scope.',
    actions: [{ kind: 'link', label: 'Engineering and design', to: '/capabilities#engineering-design' }],
  },
  // ADDED: client content
  {
    id: 'assemblies',
    keywords: ['assembly', 'assemblies', 'sub assembly', 'sub-assembly', 'build to print', 'fitment'],
    answer: 'APT supports aerospace mechanical assemblies and sub-assemblies, including precision component integration and fitment, structural and mechanical assembly support, build-to-print manufacturing and assembly documentation.',
    actions: [{ kind: 'link', label: 'Mechanical assemblies', to: '/capabilities#mechanical-assemblies' }],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Is Aero Platina Technologies Private Limited AS9100D certified?',
    answer:
      'Yes. APT is certified to AS9100:2016 by Novo Star Management Systems Solutions India Pvt Ltd (ANAB accredited) for the manufacture and supply of precision machined components and assemblies for aerospace, defence and other industrial applications.',
  },
  {
    question: 'Where is APT located?',
    answer: `APT is located at ${ADDRESS_ONE_LINE}.`,
  },
  {
    question: 'What CNC machining capabilities does APT have?',
    answer:
      'APT operates ten CNC machines including 5-axis Haas UMC 750 SS and Haas VF-5XT/40, 4-axis Haas, Hyundai WIA and Phillips VMCs, and a DX 200 CNC lathe, with Carl Zeiss CMM inspection.',
  },
  {
    question: 'Which special processes can APT arrange?',
    answer:
      'Through qualified local suppliers: heat treatment, anodizing, passivation, chromate conversion, electroless nickel plating, alodine, cadmium plating and welding.',
  },
  {
    question: 'How can I request a quote?',
    answer: 'Use the enquiry form on this website, call or WhatsApp us, or email your drawing and requirement.',
  },
];

/* ---------- matching ---------- */

const norm = (s: string): string =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const levenshtein = (a: string, b: string): number => {
  if (a === b) return 0;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
};

const fuzzyHas = (tokens: string[], word: string): boolean =>
  tokens.some((t) => t === word || (word.length > 4 && t.length > 4 && levenshtein(t, word) <= 1));

/** Returns the best matching intent, or undefined when nothing scores. */
export const matchIntent = (input: string): Intent | undefined => {
  const text = norm(input);
  if (!text) return undefined;
  const tokens = text.split(' ');
  let best: Intent | undefined;
  let bestScore = 0;
  for (const intent of INTENTS) {
    let score = 0;
    for (const kw of intent.keywords) {
      const k = norm(kw);
      if (k.includes(' ') || k.includes('-')) {
        if (text.includes(k)) score += 3 + k.split(' ').length;
      } else if (k.length <= 3) {
        if (tokens.includes(k)) score += 2;
      } else if (fuzzyHas(tokens, k)) {
        score += 2;
      }
    }
    // greetings should only win on very short messages
    if (intent.id === 'greeting' && tokens.length > 3) score = 0;
    if (score > bestScore) {
      bestScore = score;
      best = intent;
    }
  }
  return bestScore >= 2 ? best : undefined;
};
