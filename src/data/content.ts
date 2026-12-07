import type { ImageAsset } from '@/types';
import { img } from '@/data/images';

export interface Detail {
  id: string;
  eyebrow: string;
  title: string;
  overview: string[];
  offer: string[];
  steps: { title: string; text: string }[];
  applications: string[];
  glance: { label: string; value: string }[];
}

export interface MiniItem {
  slug: string;
  category: string;
  name: string;
  tag: string;
  text: string;
  image: ImageAsset;
}

export interface ArticleItem {
  title: string;
  paragraphs: string[];
  icon: 'target' | 'repeat' | 'layers' | 'shield' | 'rocket' | 'badge';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const content = {
  home: {
    aboutExtra: 'Every APT programme starts with a clear understanding of the drawing, the material and the delivery date. From the first review of your requirement to final inspection and dispatch, one coordinated team handles machining, tooling, programming, inspection and special-process control, so that you deal with one accountable partner instead of many.',
  },
  about: {
    story: [
      'Aero Platina Technologies Private Limited, known as APT, is an AS9100D certified MSME established in 2018. The company is located at Plot No 131 and 132, Hi-Tech Defence and Aerospace Park, Jala Hobli, Bengaluru 562129, Karnataka, close to Devanahalli. In a short time APT has earned a reputation for quality and on-time delivery in the aerospace and defence sectors.',
      "APT's work covers five connected areas: batch and mass production of high-precision components, mechanical assemblies, sub-systems and sub-assemblies; design and manufacture of tools, jigs and fixtures; ground handling equipment (GHE) and ground support equipment (GSE); CNC programming with SolidCAM integrated in SOLIDWORKS; and special processes carried out through qualified local suppliers in and around Bengaluru. Keeping these areas under one roof shortens lead times and keeps responsibility clear.",
      'Quality at APT is built into the way the plant runs. Our processes and systems are designed to achieve quality, repeatability, reliability and dependable delivery of parts and products, supported by an AS9100D quality management system, well-organised material storage with high traceability standards, and a calibrated inspection room that includes a Carl Zeiss 3D coordinate measuring machine. Every machine is backed up by UPS so that cutting is not interrupted by power events.',
      'Our strength is our people and our room to grow. The execution team has more than 40 experienced professionals, and machine operators hold at least an ITI qualification with a minimum of two years of practical experience. APT operates from a 13,450 sq ft industrial-standard hangar with more than 5,000 sq ft of additional floor area ready for immediate use, and one more acre of land is available for future hangars of up to 60,000 sq ft. Our direct customers include Aequs, ISRO, HAL, Wipro, Hubs (a Protolabs company), Ace Inotec, Dynamatic Technologies, Tata Sikorsky, Orluck, Mahindra Aerospace, Spacenex, UniMech, Heico, Universal Alloy Corporation and Zetwerk.',
    ],
    whyBoxes: [
      { title: 'Certified quality system', text: 'An AS9100D quality management system governs how every order is reviewed, planned, produced and inspected.' },
      { title: 'Dependable delivery', text: 'On-time delivery is a stated commitment, supported by planning, controlled stores and UPS-backed machines.' },
      { title: 'Complete traceability', text: 'Material is stored in an organised way with high traceability standards, so every part can be linked back to its source.' },
      { title: 'One accountable team', text: 'Machining, tooling, CNC programming, inspection and special-process control are coordinated by APT.' },
      { title: 'Skilled workforce', text: 'More than 40 professionals, with operators holding at least ITI qualification and two years of practical experience.' },
      { title: 'Capacity to scale', text: '5,000 sq ft+ of ready floor area today and land for hangars of up to 60,000 sq ft in the future.' },
    ],
  },
  capabilities: {
    precisionMachining: {
      id: 'precision-machining-more',
      eyebrow: 'Precision Machining',
      title: 'High-Precision Components in Batch and Mass Production',
      overview: [
        'Precision machining is the core of what APT does. We manufacture high-precision components, mechanical assemblies, sub-systems and sub-assemblies for aerospace, defence and other demanding industrial applications, from first articles and small batches to repeat mass production.',
        'Our machine shop combines 5-axis, 4-axis and 3-axis vertical machining centres with a CNC lathe. Complex parts that would need several set-ups on simpler machines can often be completed in fewer operations on our 5-axis machines, which reduces handling and helps keep features accurately related to each other.',
        'Every job follows a controlled route: the drawing and requirement are reviewed, a process plan and CNC program are prepared, material is issued from traceable stores, the part is machined, inspected in process and at the final stage, and then packed and dispatched with the required documentation.',
      ],
      offer: ['5-axis simultaneous machining on Haas UMC 750 SS and Haas VF-5XT/40', '4-axis machining with rotary tables on Haas VM 6, VF-4, VF-2, Hyundai WIA KF4600 II and Phillips PVM 1165', '3-axis milling on Haas VF-5/40 and Maple MA-850', 'CNC turning on the DX 200 lathe, up to 350 mm cutting diameter and 310 mm cutting length', 'Mechanical assemblies, sub-systems and sub-assemblies', 'In-process measurement and CMM-backed final inspection'],
      steps: [
        { title: 'Review', text: 'The drawing, material, quantity and delivery requirement are reviewed before work is accepted.' },
        { title: 'Plan and program', text: 'Methods engineers prepare the process plan, fixtures and the SolidCAM program, proven in simulation.' },
        { title: 'Machine', text: 'Parts are machined on the most suitable machine, from 3-axis to 5-axis simultaneous.' },
        { title: 'Inspect', text: 'Features are checked in process, then fully inspected, with CMM measurement where required.' },
        { title: 'Finish and dispatch', text: 'Special processes are arranged where needed, then parts are packed and dispatched.' },
      ],
      applications: ['Aircraft structural brackets', 'Housings and enclosures', 'Mechanical assemblies', 'Sub-systems for defence programmes', 'Helicopter and aircraft ground equipment parts', 'Space and engineering components'],
      glance: [
        { label: 'Machines', value: '10 CNC machines' },
        { label: 'Axes', value: '3-axis, 4-axis and 5-axis' },
        { label: 'Quality system', value: 'AS9100D' },
        { label: 'Production', value: 'Batch and mass production' },
        { label: 'Power', value: 'All machines on UPS backup' },
      ],
    },
    tooling: {
      id: 'tooling-more',
      eyebrow: 'Tooling',
      title: 'Tools Designed and Built In-House',
      overview: [
        'Good parts begin with good tooling. APT designs and manufactures its own tools, so that machining set-ups, templates and sheet-metal tools are ready when production starts and can be modified quickly when a drawing changes.',
        'Our tooling range includes machining fixtures, sheet-metal tools, contour templates and drill templates. Because the tool room works alongside the machine shop and the methods team, tooling is designed around the actual machines, cutters and inspection methods used on the shop floor.',
        'In-house tooling gives customers three practical advantages: shorter lead time to first part, tighter control of repeatability from batch to batch, and a single point of responsibility for both the tool and the part made with it.',
      ],
      offer: ['Machining fixtures for milling and turning', 'Sheet-metal forming and trimming tools', 'Contour templates for checking profiles', 'Drill templates for accurate hole patterns', 'Tool modification and repair as designs evolve'],
      steps: [
        { title: 'Understand the part', text: 'The part drawing and operation sequence define what the tool must locate, clamp and support.' },
        { title: 'Design', text: 'The tool is modelled in SOLIDWORKS so fit, clamping and tool access are checked before manufacture.' },
        { title: 'Manufacture', text: 'The tool is machined in-house on APT\'s CNC machines.' },
        { title: 'Prove out', text: 'The tool is tried with the part and verified before it is released to production.' },
      ],
      applications: ['Batch machining set-ups', 'Sheet-metal parts', 'Profile checking', 'Hole-pattern drilling', 'Repeat production'],
      glance: [
        { label: 'Design', value: 'SOLIDWORKS' },
        { label: 'Made', value: 'In-house' },
        { label: 'Tool types', value: 'Fixtures, sheet-metal tools, templates' },
        { label: 'Benefit', value: 'Shorter lead time and better repeatability' },
      ],
    },
    jigsFixtures: {
      id: 'jigs-fixtures-more',
      eyebrow: 'Jigs and Fixtures',
      title: 'Modular Jigs and Main Assembly Jigs for Aerospace',
      overview: [
        'Aircraft structures are assembled, not just machined, and assembly accuracy depends on the jigs that hold every part in position. APT designs and manufactures modular jigs for aerospace sub-assembly and main assembly jigs for various modules.',
        'A jig defines the geometry of the assembly: it locates each component, holds it during joining and allows the assembled structure to be checked. A well-built jig protects alignment, reduces rework and makes assembly repeatable from one unit to the next.',
        'APT combines its machining capability, tool design experience and inspection facilities to deliver jigs that are rigid, accurate and practical to use on the assembly floor.',
      ],
      offer: ['Modular jigs for aerospace sub-assembly', 'Main assembly jigs for various modules', 'Machining fixtures for production parts', 'Drill and contour templates', 'Design for manufacture advice at the drawing stage'],
      steps: [
        { title: 'Requirement', text: 'Assembly drawings, datum scheme and access needs are studied with the customer.' },
        { title: 'Design', text: 'The jig is modelled in 3D, including locators, clamps and support structure.' },
        { title: 'Build', text: 'Plates, locators and structures are machined and assembled in-house.' },
        { title: 'Verify', text: 'The finished jig is measured and checked before hand-over.' },
      ],
      applications: ['Aircraft and helicopter sub-assemblies', 'Module main assembly', 'Structural alignment', 'Repeat assembly production'],
      glance: [
        { label: 'Jig types', value: 'Modular and main assembly' },
        { label: 'Design tool', value: 'SOLIDWORKS' },
        { label: 'Inspection', value: 'Carl Zeiss 3D CMM available' },
        { label: 'Delivery', value: 'Built and verified in-house' },
      ],
    },
    gheGse: {
      id: 'ghe-gse-more',
      eyebrow: 'GHE and GSE',
      title: 'Ground Handling and Ground Support Equipment',
      overview: [
        'Ground handling equipment (GHE) and ground support equipment (GSE) keep aircraft safe and serviceable on the ground, during assembly, maintenance and transport. APT designs and manufactures a range of such equipment for aerospace programmes.',
        'The equipment we have built includes the ALH blade dolly, assembly jig platform, ALH ground locks, Jaguar wing air transport jig, ladders, Hawk assembly platform and engine mounting stand. Each item is made to give safe access, secure support and careful handling of valuable aircraft parts.',
        'Because APT also machines precision parts, GHE and GSE built here benefit from the same discipline in welding preparation, machining, fit-up and inspection.',
      ],
      offer: ['ALH blade dolly', 'Assembly jig platform', 'ALH ground locks', 'Jaguar wing air transport jig', 'Ladders for aircraft access', 'Hawk assembly platform', 'Engine mounting stand'],
      steps: [
        { title: 'Specify', text: 'Load, access, handling and safety needs are defined with the customer.' },
        { title: 'Design', text: 'A 3D model and drawings are prepared for approval.' },
        { title: 'Fabricate and machine', text: 'Structures are fabricated and critical interfaces machined for accurate fit.' },
        { title: 'Inspect and deliver', text: 'The equipment is checked against the drawing before dispatch.' },
      ],
      applications: ['Helicopter programmes', 'Fighter and trainer aircraft support', 'Wing and module transport', 'Assembly line access', 'Engine installation and removal'],
      glance: [
        { label: 'Examples', value: '8 equipment types shown in gallery' },
        { label: 'Programmes', value: 'ALH, Jaguar, Hawk' },
        { label: 'Made', value: 'Designed and built by APT' },
      ],
    },
    cncProgramming: {
      id: 'cnc-programming-more',
      eyebrow: 'CNC Programming',
      title: 'SolidCAM Integrated in SOLIDWORKS',
      overview: [
        'Accurate machining begins with accurate programming. APT\'s programmers use SolidCAM, which is seamlessly integrated in SOLIDWORKS, so the same 3D model used for design drives the toolpaths. This removes data translation and reduces the chance of errors.',
        'SolidCAM\'s patented iMachining technology, together with 3D and high-speed milling and 5-axis simultaneous milling, lets us remove material efficiently while protecting tools and machines. A tool path manager and tool simulation module allow every program to be checked on screen before it reaches the machine.',
        'The same environment supports part and assembly modelling and drafting, and runs on Lenovo workstations. For turned parts, CNC turning simulation proves the cycle before cutting.',
      ],
      offer: ['iMachining with 3D milling and high-speed machining', '5-axis simultaneous milling', 'CNC turning simulation', 'Tool path manager', 'Tool simulation module', 'Part and assembly modelling', 'Drafting capabilities'],
      steps: [
        { title: 'Model', text: 'The customer model or drawing is built or imported in SOLIDWORKS.' },
        { title: 'Strategy', text: 'Machining operations, tools and set-ups are planned.' },
        { title: 'Program', text: 'Toolpaths are created in SolidCAM.' },
        { title: 'Simulate', text: 'Tool motion is checked on screen for collisions and finish.' },
        { title: 'Post and release', text: 'The program is posted to the machine control and released to the shop floor.' },
      ],
      applications: ['Complex 3D surfaces', '5-axis parts', 'Thin-wall and lightweight structures', 'Turned components', 'Fixtures and tooling'],
      glance: [
        { label: 'Software', value: 'SolidCAM in SOLIDWORKS' },
        { label: 'Technology', value: 'iMachining' },
        { label: 'Hardware', value: 'Lenovo workstations' },
        { label: 'Machining', value: '3D, high-speed, 5-axis simultaneous' },
      ],
    },
    specialProcesses: {
      id: 'special-processes-more',
      eyebrow: 'Special Processes',
      title: 'Special Processes Through Qualified Local Suppliers',
      overview: [
        'Many aerospace parts need more than machining. Heat treatment and surface processes give a component its required strength, corrosion resistance and wear behaviour. APT has qualified, reliable local suppliers in and around Bengaluru for these processes and for specialised machining.',
        'Heat treatment includes case hardening and precipitation hardening. Surface and joining processes include anodizing, passivation, chromate conversion coating, electroless nickel plating, alodine, cadmium plating and welding.',
        'APT coordinates the whole route, so the customer receives finished parts through a single window instead of managing several vendors.',
      ],
      offer: ['Case hardening', 'Precipitation hardening', 'Anodizing', 'Passivation', 'Chromate conversion coating', 'Electroless nickel plating', 'Alodine', 'Cadmium plating', 'Welding'],
      steps: [
        { title: 'Specify', text: 'The drawing and specification call out the required process.' },
        { title: 'Select supplier', text: 'A qualified local supplier is chosen for the process.' },
        { title: 'Coordinate', text: 'APT plans the sequence between machining and processing.' },
        { title: 'Verify', text: 'Parts are inspected on return before further operations or dispatch.' },
      ],
      applications: ['Corrosion protection', 'Surface hardening', 'Wear resistance', 'Electrical and surface requirements', 'Welded assemblies'],
      glance: [
        { label: 'Route', value: 'Outsourced to qualified suppliers' },
        { label: 'Location', value: 'In and around Bengaluru' },
        { label: 'Control', value: 'Coordinated by APT' },
      ],
    },
    processFlow: {
      id: 'process-flow-more',
      eyebrow: 'Process Flow',
      title: 'From Customer RFQ to Delivery',
      overview: [
        'A clear process is what makes delivery dependable. Every APT order follows the same controlled path, so customers know what happens at each stage.',
        'The flow runs from the customer\'s request for quotation, through contract review and planning, to stores, production, final inspection and dispatch, and then back to the customer. Contract review confirms that APT can meet the technical, quality and delivery requirements before an order is accepted.',
      ],
      offer: ['Customer enquiry and RFQ', 'Contract review', 'Production planning and control', 'Material stores with traceability', 'Machining and assembly', 'Final inspection', 'Packing and dispatch'],
      steps: [
        { title: 'RFQ', text: 'The customer\'s drawing and requirement are received.' },
        { title: 'Contract review', text: 'Technical, quality and delivery requirements are confirmed.' },
        { title: 'Planning', text: 'Process, tooling, programs and schedule are prepared.' },
        { title: 'Stores', text: 'Material and tools are issued with traceability.' },
        { title: 'Production', text: 'Parts are machined and assembled.' },
        { title: 'Final inspection', text: 'Parts are inspected against the drawing.' },
        { title: 'Dispatch', text: 'Parts are packed and sent, with feedback returning to the customer.' },
      ],
      applications: ['Prototype and first-article orders', 'Batch production', 'Repeat orders'],
      glance: [
        { label: 'Stages', value: 'RFQ to dispatch' },
        { label: 'Control', value: 'AS9100D quality system' },
      ],
    },
  },
} satisfies {
  home: { aboutExtra: string };
  about: { story: string[]; whyBoxes: { title: string; text: string }[] };
  capabilities: Record<string, Detail>;
};

export const infrastructure: Record<'facility' | 'machineryOverview' | 'inspection', Detail> = {
  facility: {
    id: 'facility-more',
    eyebrow: 'Facility',
    title: 'A Hangar Built for Precision and Growth',
    overview: [
      'APT operates from a 13,450 sq ft industrial-standard hangar at the Hi-Tech Defence and Aerospace Park, Devanahalli, Bengaluru. The hangar houses the CNC machine shop, the inspection room, stores, tool crib, packing and dispatch.',
      'More than 5,000 sq ft of additional floor area is ready for immediate use, giving APT room to add machines and take on new programmes without delay.',
      'For the longer term, one additional acre of land is available, with potential for hangars of 60,000 sq ft for defence equipment, aero structures and electronic systems.',
      'All machines are on UPS backup for continuous power, and material storage is well organised, with high traceability standards.',
    ],
    offer: ['13,450 sq ft industrial-standard hangar', '5,000+ sq ft additional floor area ready', 'UPS backup on all machines', 'Organised, traceable material storage', 'Dedicated inspection room', 'Tool crib, packing and dispatch areas'],
    steps: [],
    applications: ['Machining', 'Assembly', 'Inspection', 'Storage and dispatch', 'Future expansion'],
    glance: [
      { label: 'Hangar', value: '13,450 sq ft' },
      { label: 'Ready extra space', value: '5,000+ sq ft' },
      { label: 'Expansion land', value: '1 acre' },
      { label: 'Future hangars', value: 'Up to 60,000 sq ft' },
      { label: 'Location', value: 'Hi-Tech Defence & Aerospace Park' },
    ],
  },
  machineryOverview: {
    id: 'machinery-more',
    eyebrow: 'Machinery',
    title: 'A Machine Shop Matched to Aerospace Work',
    overview: [
      "APT's ten CNC machines are chosen to cover the range of aerospace parts we make. Two 5-axis machines, the Haas UMC 750 SS and Haas VF-5XT/40, handle complex geometry in fewer set-ups. Four-axis machines with rotary tables suit prismatic parts needing machining on several faces, and 3-axis machines provide efficient capacity for simpler work.",
      'A DX 200 CNC lathe handles turned components up to 350 mm cutting diameter and 310 mm cutting length.',
      'Together the machines give APT flexibility to balance workload, run batches in parallel and keep delivery commitments.',
    ],
    offer: [],
    steps: [],
    applications: ['5-axis complex parts', '4-axis prismatic parts', '3-axis general machining', 'Turned parts'],
    glance: [
      { label: 'Total', value: '10 CNC machines' },
      { label: '5-axis', value: '2' },
      { label: 'Lathe', value: '1' },
    ],
  },
  inspection: {
    id: 'inspection-more',
    eyebrow: 'Inspection',
    title: 'Measured, Not Assumed',
    overview: [
      "Aerospace parts must be proven, not assumed, to meet the drawing. APT's quality room is equipped for dimensional, form and surface checks, and is led by a Carl Zeiss 3D coordinate measuring machine (CMM).",
      'The Carl Zeiss Contura G2 10/16/6 RDS has a measuring range of X 1000 by Y 1600 by Z 600 mm, uses CAD-based measurement and evaluation, and supports Computer Aided Accuracy (CAA) calibration. An Omega OPTI-COM VMM 3D optical measuring machine adds non-contact measurement with 24x to 125x optical magnification, and a Mitutoyo Surftest SJ-210 verifies surface roughness.',
      'A full set of calibrated gauges, including height gauges, a granite surface table, digital vernier, micrometers, pin gauges, dial indicators, an 82-piece slip gauge set, a bevel protractor, bore gauges, a radius gauge and a feeler gauge, supports shop-floor inspection.',
    ],
    offer: ['CAD-based CMM measurement', 'Optical and 3D vision measurement', 'Surface roughness testing', '2D height gauge with controller', 'Calibrated hand gauges'],
    steps: [],
    applications: ['First-article inspection', 'In-process checks', 'Final inspection', 'Surface finish verification'],
    glance: [
      { label: 'CMM', value: 'Carl Zeiss Contura G2 10/16/6 RDS' },
      { label: 'CMM range', value: '1000 x 1600 x 600 mm' },
      { label: 'Optical', value: 'Omega OPTI-COM VMM 3D' },
      { label: 'Surface', value: 'Mitutoyo Surftest SJ-210' },
    ],
  },
};

export const machines: MiniItem[] = [
  { slug: 'haas-umc-750-ss', category: 'CNC machinery', name: 'Haas UMC 750 SS', tag: '5-axis VMC, 762 x 508 x 508 mm', text: 'A 5-axis machining centre with a cradle table of 500 mm diameter and B-axis tilt of +110 to -35 degrees. It lets complex aerospace parts be machined on several faces in a single set-up, which reduces handling and helps hold the relationship between features.', image: img('machines/machine-haas-umc750', 'Haas UMC 750 SS 5-axis machining centre at APT') },
  { slug: 'haas-vf-5xt-40', category: 'CNC machinery', name: 'Haas VF-5XT/40', tag: 'VMC with 5th axis, 1524 x 660 x 635 mm', text: 'A large-envelope vertical machining centre with a 5th-axis trunnion. Its long X travel suits bigger components and structural parts that need machining from multiple angles.', image: img('machines/machine-haas-vf5xt', 'Haas VF-5XT/40 vertical machining centre') },
  { slug: 'haas-vm-6', category: 'CNC machinery', name: 'Haas VM 6', tag: 'VMC with 4th axis, 1626 x 813 x 762 mm', text: 'A long-travel machining centre with a 4th-axis rotary table, used for larger parts and for machining several faces of a component with fewer re-clamps.', image: img('machines/machine-haas-vm6', 'Haas VM 6 machining centre') },
  { slug: 'haas-vf-4', category: 'CNC machinery', name: 'Haas VF-4', tag: 'VMC, 4th axis or 3-axis, 1250 x 508 x 508 mm', text: 'A versatile machining centre that can run as a 3-axis machine or with a 4th axis, giving flexible capacity for mid-size parts.', image: img('machines/machine-haas-vf4', 'Haas VF-4 vertical machining centre') },
  { slug: 'haas-vf-5-40', category: 'CNC machinery', name: 'Haas VF-5/40', tag: '3-axis VMC, 1270 x 660 x 635 mm', text: 'A 3-axis machining centre with generous travel for efficient machining of larger prismatic parts and fixtures.', image: img('machines/machine-haas-vf5-40', 'Haas VF-5/40 vertical machining centre') },
  { slug: 'haas-vf-2', category: 'CNC machinery', name: 'Haas VF-2', tag: 'VMC with 4th axis, 762 x 406 x 508 mm', text: 'A compact machining centre with a 4th-axis rotary table, well suited to smaller precision parts and repeat batch work.', image: img('machines/machine-haas-vf2', 'Haas VF-2 vertical machining centre') },
  { slug: 'maple-ma-850', category: 'CNC machinery', name: 'Maple MA-850', tag: '3-axis VMC, 800 x 520 x 550 mm', text: 'A reliable 3-axis machining centre that adds capacity for general machining and fixture work.', image: img('machines/machine-maple-ma850', 'Maple MA-850 vertical machining centre') },
  { slug: 'hyundai-wia-kf4600-ii', category: 'CNC machinery', name: 'Hyundai WIA KF4600 II', tag: '4-axis VMC, 900 x 460 x 560 mm', text: 'A rigid 4-axis machining centre with a rotary table, used for repeatable batch production of parts requiring multi-face machining.', image: img('machines/machine-hyundai-kf4600', 'Hyundai WIA KF4600 II 4-axis VMC') },
  { slug: 'phillips-pvm-1165', category: 'CNC machinery', name: 'Phillips PVM 1165', tag: 'VMC with 4th axis, 1100 x 650 x 600 mm', text: 'A mid-size machining centre with a 4th axis, balancing travel and rigidity for a wide range of components.', image: img('machines/machine-phillips-pvm1165', 'Phillips PVM 1165 vertical machining centre') },
  { slug: 'dx-200', category: 'CNC machinery', name: 'DX 200', tag: 'CNC lathe, max cutting dia 350 mm, length 310 mm', text: 'A CNC turning centre for shafts, bushes, pins and other round components, with programs proven in simulation before cutting.', image: img('machines/machine-dx200-lathe', 'DX 200 CNC lathe') },
];

export const gseItems: MiniItem[] = [
  { slug: 'alh-blade-dolly', category: 'GHE / GSE', name: 'ALH blade dolly', tag: 'GHE / GSE', text: 'A wheeled support used to hold and move helicopter rotor blades safely during handling and storage, designed to protect the blade and the people handling it.', image: img('ghe/ghe-83', 'ALH blade dolly, ground support equipment by APT') },
  { slug: 'assembly-jig-platform', category: 'GHE / GSE', name: 'Assembly jig platform', tag: 'GHE / GSE', text: 'A working platform and jig used during sub-assembly, giving workers safe access while holding the structure accurately.', image: img('ghe/ghe-84', 'Assembly jig platform, ground support equipment by APT') },
  { slug: 'alh-ground-locks', category: 'GHE / GSE', name: 'ALH ground locks', tag: 'GHE / GSE', text: 'Locking devices used to secure parts of the helicopter on the ground when it is not in operation.', image: img('ghe/ghe-85', 'ALH ground locks, ground support equipment by APT') },
  { slug: 'jaguar-wing-air-transport-jig', category: 'GHE / GSE', name: 'Jaguar wing air transport jig', tag: 'GHE / GSE', text: 'A jig that supports a wing during transport by air or road, designed to hold it securely and avoid damage.', image: img('ghe/ghe-86', 'Jaguar wing air transport jig, ground support equipment by APT') },
  { slug: 'aircraft-access-ladder', category: 'GHE / GSE', name: 'Ladder', tag: 'GHE / GSE', text: 'Aircraft-access ladders built for stable, safe access to the work area.', image: img('ghe/ghe-87', 'Aircraft access ladder, ground support equipment by APT') },
  { slug: 'hawk-assembly-platform', category: 'GHE / GSE', name: 'Hawk assembly platform', tag: 'GHE / GSE', text: 'A platform that gives stable access around the aircraft structure during assembly.', image: img('ghe/ghe-88', 'Hawk assembly platform, ground support equipment by APT') },
  { slug: 'engine-mounting-stand', category: 'GHE / GSE', name: 'Engine mounting stand', tag: 'GHE / GSE', text: 'A stand used to hold an engine securely during installation, removal and maintenance.', image: img('ghe/ghe-89', 'Engine mounting stand, ground support equipment by APT') },
  { slug: 'hangar-access-ladder', category: 'GHE / GSE', name: 'Ladder (hangar access)', tag: 'GHE / GSE', text: 'Access ladder for working at height around aircraft and equipment.', image: img('ghe/ghe-90', 'Hangar access ladder, ground support equipment by APT') },
];

export const inspectionItems: MiniItem[] = [
  { slug: 'carl-zeiss-3d-cmm', category: 'Inspection equipment', name: 'Carl Zeiss 3D CMM', tag: 'Contura G2 10/16/6 RDS', text: 'The main reference for dimensional inspection. It measures complex geometry directly against the CAD model and supports calibration through Computer Aided Accuracy (CAA).', image: img('quality/quality-zeiss-cmm', 'Carl Zeiss Contura G2 3D CMM') },
  { slug: 'omega-opti-com-vmm-3d', category: 'Inspection equipment', name: 'Omega OPTI-COM VMM 3D', tag: 'Optical, 24x to 125x', text: 'A video measuring machine for small, delicate or thin features that are difficult to touch, with 3D vision software.', image: img('quality/quality-omega-vmm', 'Omega OPTI-COM video measuring machine') },
  { slug: 'mitutoyo-surftest-sj-210', category: 'Inspection equipment', name: 'Mitutoyo Surftest SJ-210', tag: 'Surface roughness', text: 'A portable surface roughness tester used to confirm that machined surfaces meet the finish required on the drawing.', image: img('quality/quality-surftest', 'Mitutoyo Surftest SJ-210 roughness tester') },
  { slug: 'ultima-m-700-height-gauge', category: 'Inspection equipment', name: '2D Height Gauge ULTIMA M 700', tag: 'With EL 100 controller', text: 'A precision height gauge for fast, accurate measurements of heights, positions and diameters.', image: img('quality/quality-height-gauge', 'ULTIMA M 700 2D height gauge') },
  { slug: 'digital-height-gauge', category: 'Inspection equipment', name: 'Digital height gauge', tag: 'Dimensional gauge', text: 'Digital height gauge for layout and dimensional checks.', image: img('quality/quality-digital-height-gauge', 'Digital height gauge') },
  { slug: 'digital-vernier', category: 'Inspection equipment', name: 'Digital vernier', tag: 'Hand gauge', text: 'Digital vernier calipers for shop-floor measurement.', image: img('quality/quality-vernier', 'Digital vernier caliper') },
  { slug: 'micrometer', category: 'Inspection equipment', name: 'Micrometer', tag: 'Hand gauge', text: 'Digital micrometers for precision dimension checks.', image: img('quality/quality-micrometer', 'Digital micrometer') },
];

export const article: { eyebrow: string; title: string; intro: string; items: ArticleItem[] } = {
  eyebrow: 'Insight',
  title: 'Why Precision Machining Matters in Aerospace and Defence',
  intro: 'In aerospace and defence, accuracy, consistency and reliability are not optional. This is how precision machining at APT supports them.',
  items: [
    { title: 'Precision that meets stringent standards', paragraphs: ['Aerospace components are made to very tight tolerances because even small errors can affect fit, performance and safety. CNC machining follows computer-directed instructions, which reduces variation caused by manual handling.', 'At APT, programs are proven in simulation, parts are measured in process and final inspection uses calibrated equipment, so what reaches the customer matches the drawing.'], icon: 'target' },
    { title: 'Complex geometry, repeatable results', paragraphs: ['Modern aircraft parts often have curved surfaces, thin walls and features on several faces. Multi-axis machining, including our 5-axis and 4-axis machines, creates these shapes in fewer set-ups.', 'Fixtures, stable programs and consistent inspection make it possible to repeat the same result across a whole batch or across repeat orders.'], icon: 'repeat' },
    { title: 'Suited to demanding materials', paragraphs: ['Aerospace and defence parts are made from materials chosen for strength, low weight and resistance to heat and corrosion. Each material needs its own cutting tools, speeds and cooling strategy.', "APT plans machining parameters to suit the material and the part, as specified on the customer's drawing."], icon: 'layers' },
    { title: 'Surface quality and durability', paragraphs: ['A well-controlled surface finish reduces friction and wear and improves fatigue behaviour. After machining, parts often need processes such as heat treatment, anodizing, passivation or plating.', 'APT coordinates these special processes through qualified local suppliers and checks parts on return.'], icon: 'shield' },
    { title: 'Supporting advanced programmes', paragraphs: ['Lighter structures, compact systems, space hardware and unmanned platforms all depend on accurate manufacturing. CAD/CAM and simulation help find design and process problems before material is cut.', "APT's SolidCAM and SOLIDWORKS workflow and its in-house tooling support programmes from prototype to batch production."], icon: 'rocket' },
    { title: 'Compliance and traceability', paragraphs: ['Customers in aerospace and defence need evidence as well as parts: records that show where material came from and how a part was made and inspected.', 'APT works under an AS9100D certified quality system, with organised material storage and high traceability standards.'], icon: 'badge' },
  ],
};

export const quality: Record<'certificate' | 'policy' | 'training', Detail> = {
  certificate: {
    id: 'certificate-more',
    eyebrow: 'AS9100D',
    title: 'What AS9100D Certification Means for You',
    overview: [
      'AS9100 is the quality management standard for the aerospace industry. APT is certified to AS9100:2016 by Novo Star Management Systems Solutions India Pvt Ltd, an ANAB accredited body, for the manufacture and supply of precision machined components and assemblies for aerospace, defence and other industrial applications.',
      'For customers, certification means documented, audited processes for contract review, planning, purchasing, production, inspection, corrective action and continual improvement.',
    ],
    offer: ['Documented and audited processes', 'Contract review before acceptance', 'Controlled purchasing and stores', 'Inspection and records', 'Continual improvement'],
    steps: [],
    applications: ['Aerospace', 'Defence', 'Space', 'Other industrial applications'],
    glance: [
      { label: 'Standard', value: 'AS9100:2016' },
      { label: 'Issued by', value: 'Novo Star Management Systems Solutions India Pvt Ltd' },
      { label: 'Accreditation', value: 'ANAB' },
    ],
  },
  policy: {
    id: 'policy-more',
    eyebrow: 'Quality Policy',
    title: 'Five Commitments Behind Every Order',
    overview: ['APT is committed to enhancing customer satisfaction by meeting customer and applicable legal requirements. The commitment is delivered through five practices.'],
    offer: ['Safe and reliable components: every part is made with its end use in mind.', 'Continual improvement of QMS processes: processes are reviewed and improved over time.', 'Effective application of the QMS: procedures are followed in daily work, not only documented.', 'Employee participation, involvement and empowerment: people closest to the work help improve it.', 'Cost leadership: efficient processes keep costs competitive without compromising quality.'],
    steps: [],
    applications: [],
    glance: [{ label: 'Focus', value: 'Customer satisfaction' }],
  },
  training: {
    id: 'training-more',
    eyebrow: 'Training',
    title: 'People Who Are Trained to Make the Difference',
    overview: [
      'Quality is delivered by people. APT is committed to the continuous development of its workforce, with training that is 80 percent hands-on and 20 percent theory.',
      'Training covers CNC machining, programming, operation and maintenance, and gives quality inspectors instruction in inspection methods, including the use of CMM. All machine operators hold at least an ITI qualification and have at least two years of practical experience.',
      'The 40+ strong execution team has its skills upgraded through planned training in planning, communication, engineering fundamentals, advanced manufacturing engineering and quality.',
    ],
    offer: ['CNC machining and operation', 'CNC programming', 'Machine maintenance', 'CMM inspection methods', 'Planning and communication', 'Engineering fundamentals'],
    steps: [],
    applications: [],
    glance: [
      { label: 'Team', value: '40+ professionals' },
      { label: 'Training', value: '80% hands-on, 20% theory' },
      { label: 'Operators', value: 'ITI qualified, 2+ years experience' },
    ],
  },
};

export const extraFaqs: FaqItem[] = [
  { question: 'What types of parts can APT machine?', answer: 'APT machines high-precision components, mechanical assemblies, sub-systems and sub-assemblies for aerospace, defence and other industrial applications, in batch and mass production, using 3-axis, 4-axis and 5-axis machining centres and a CNC lathe.' },
  { question: 'Can APT make tooling for my own production?', answer: 'Yes. APT designs and manufactures machining fixtures, sheet-metal tools, contour templates, drill templates, modular jigs and main assembly jigs.' },
  { question: 'How does APT ensure parts match the drawing?', answer: 'Through programs proven in simulation, in-process checks, final inspection with calibrated equipment including a Carl Zeiss 3D CMM, and an AS9100D quality management system.' },
  { question: 'Does APT handle heat treatment and plating?', answer: 'Yes, through qualified local suppliers in and around Bengaluru, coordinated by APT: heat treatment, anodizing, passivation, chromate conversion, electroless nickel plating, alodine, cadmium plating and welding.' },
  { question: 'Can APT grow with my programme?', answer: 'APT has a 13,450 sq ft hangar, more than 5,000 sq ft of ready additional space and one acre of land for future hangars of up to 60,000 sq ft.' },
  { question: 'What lead time can I expect?', answer: 'Lead time depends on the part, material, quantity and special processes involved. Please contact us with your requirement and we will confirm a schedule.' },
];

