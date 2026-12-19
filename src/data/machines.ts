import type { Machine, ProcessStep, QualityItem } from '@/types';
import { img } from './images';

const vmcSteps = (axisNote: string): ProcessStep[] => [
  { title: 'Fixture and workpiece loaded', text: 'The raw billet is clamped on a dedicated fixture and zeroed on the machine table.' },
  { title: 'CNC program loaded', text: 'The CNC toolpath is verified in simulation and loaded to the machine control.' },
  { title: 'Tool changer selects tool', text: 'The automatic tool changer picks the first cutter and measures its length offset.' },
  { title: 'Spindle and axes cut', text: `The spindle and axes follow the toolpath to remove material. ${axisNote}` },
  { title: 'In-process measurement', text: 'Critical features are probed or gauged at the machine before the part is released.' },
  { title: 'CMM final inspection', text: 'The finished part moves to the Carl Zeiss CMM for CAD-based final inspection.' },
];

const latheSteps: ProcessStep[] = [
  { title: 'Bar or blank loaded', text: 'The workpiece is loaded and gripped in the chuck.' },
  { title: 'CNC program loaded', text: 'The turning program is verified and loaded to the machine control.' },
  { title: 'Turret selects tool', text: 'The turret indexes to the first turning or boring tool.' },
  { title: 'Spindle turns, tool cuts', text: 'The chuck rotates while the tool feeds along X and Z to cut the profile.' },
  { title: 'In-process measurement', text: 'Diameters and lengths are checked with gauges between operations.' },
  { title: 'CMM final inspection', text: 'The finished part is inspected against the drawing before dispatch.' },
];

const cmmSteps: ProcessStep[] = [
  { title: 'Part placed on granite table', text: 'The machined part is cleaned and placed on the granite measuring table.' },
  { title: 'CAD model loaded', text: 'The CAD model and inspection plan are loaded into the measuring software.' },
  { title: 'Probe qualified', text: 'The stylus is calibrated on a reference sphere, using CAA calibration mode.' },
  { title: 'Probe touches features', text: 'The bridge, carriage and quill move the probe across the features to be measured.' },
  { title: 'Deviations evaluated', text: 'Measured points are compared with CAD nominal values and tolerances.' },
  { title: 'Report issued', text: 'An inspection report is generated and filed with the traceability record.' },
];

export const MACHINES: Machine[] = [
  {
    id: 'haas-umc-750-ss',
    name: 'Haas UMC 750 SS',
    maker: 'Haas',
    type: '5-axis vertical machining centre',
    summary: 'Cradle-table 5-axis machine for complex aerospace parts in a single set-up.',
    travel: '762 x 508 x 508 mm',
    specs: [
      { label: 'Type', value: '5-axis VMC' },
      { label: 'Travel (X x Y x Z)', value: '762 x 508 x 508 mm' },
      { label: 'Table', value: 'Cradle type, dia 500 mm' },
      { label: 'B-axis tilt', value: '+110° / -35°' },
    ],
    image: img('machines/machine-haas-umc750', 'Haas UMC 750 SS 5-axis machining centre at Aero Platina Technologies Private Limited'),
    variant: 'umc5',
    modelUrl: '/models/haas-umc-750-ss.glb',
    steps: vmcSteps('The cradle table tilts and rotates so the part is machined from five sides.'),
    in360: true,
  },
  {
    id: 'haas-vf-5xt-40',
    name: 'Haas VF-5XT/40',
    maker: 'Haas',
    type: 'VMC with 5th axis trunnion',
    summary: 'Large-envelope VMC with a trunnion for 5-axis work on bigger components.',
    travel: '1524 x 660 x 635 mm',
    specs: [
      { label: 'Type', value: 'VMC with 5th axis' },
      { label: 'Travel (X x Y x Z)', value: '1524 x 660 x 635 mm' },
      { label: 'Fifth axis', value: 'Trunnion' },
    ],
    image: img('machines/machine-haas-vf5xt', 'Haas VF-5XT/40 vertical machining centre'),
    variant: 'vmc5',
    modelUrl: '/models/haas-vf-5xt-40.glb',
    steps: vmcSteps('The trunnion indexes the part to reach multiple faces.'),
    in360: true,
  },
  {
    id: 'haas-vm-6',
    name: 'Haas VM 6',
    maker: 'Haas',
    type: 'VMC with 4th axis',
    summary: 'Long-travel VMC for large structural parts, with a rotary table.',
    travel: '1626 x 813 x 762 mm',
    specs: [
      { label: 'Type', value: 'VMC with 4th axis' },
      { label: 'Travel (X x Y x Z)', value: '1626 x 813 x 762 mm' },
      { label: 'Fourth axis', value: 'Rotary table' },
    ],
    image: img('machines/machine-haas-vm6', 'Haas VM 6 machining centre on the Aero Platina Technologies Private Limited shop floor'),
    variant: 'vmc4',
    modelUrl: '/models/haas-vm-6.glb',
    steps: vmcSteps('The 4th-axis rotary table positions the part around the A axis.'),
    in360: true,
  },
  {
    id: 'hyundai-wia-kf4600-ii',
    name: 'Hyundai WIA KF4600 II',
    maker: 'Hyundai WIA',
    type: '4-axis vertical machining centre',
    summary: 'Rigid 4-axis VMC suited to repeatable batch production.',
    travel: '900 x 460 x 560 mm',
    specs: [
      { label: 'Type', value: '4-axis VMC' },
      { label: 'Travel (X x Y x Z)', value: '900 x 460 x 560 mm' },
      { label: 'Fourth axis', value: 'Rotary table' },
    ],
    image: img('machines/machine-hyundai-kf4600', 'Hyundai WIA KF4600 II 4-axis VMC'),
    variant: 'vmc4dark',
    modelUrl: '/models/hyundai-wia-kf4600-ii.glb',
    steps: vmcSteps('The rotary axis indexes the part between cutting passes.'),
    in360: true,
  },
  {
    id: 'dx-200',
    name: 'DX 200',
    maker: 'Doosan',
    type: 'CNC lathe',
    summary: 'CNC turning centre for shafts, bushes and round components.',
    travel: 'Max cutting dia 350 mm, length 310 mm',
    specs: [
      { label: 'Type', value: 'CNC lathe' },
      { label: 'Max cutting diameter', value: '350 mm' },
      { label: 'Max cutting length', value: '310 mm' },
    ],
    image: img('machines/machine-dx200-lathe', 'DX 200 CNC lathe'),
    variant: 'lathe',
    modelUrl: '/models/dx-200.glb',
    steps: latheSteps,
    in360: true,
  },
  {
    id: 'carl-zeiss-contura-g2',
    name: 'Carl Zeiss Contura G2',
    maker: 'Carl Zeiss',
    type: '3D coordinate measuring machine',
    summary: 'CAD-based 3D CMM for final and first-article inspection, Contura G2 10/16/6 RDS.',
    travel: '1000 x 1600 x 600 mm',
    specs: [
      { label: 'Model', value: 'Contura G2 10/16/6 RDS' },
      { label: 'Measuring range (X x Y x Z)', value: '1000 x 1600 x 600 mm' },
      { label: 'Software', value: 'CAD-supported measurement and evaluation' },
      { label: 'Calibration', value: 'Computer Aided Accuracy (CAA)' },
    ],
    image: img('quality/quality-zeiss-cmm', 'Carl Zeiss Contura G2 3D CMM'),
    variant: 'cmm',
    modelUrl: '/models/carl-zeiss-contura-g2.glb',
    steps: cmmSteps,
    in360: true,
  },
];

/** Full machinery list for the table (all ten machines from the corporate deck). */
export const MACHINERY_LIST: {
  name: string;
  type: string;
  travel: string;
  image: ReturnType<typeof img>;
}[] = [
  { name: 'Haas UMC 750 SS', type: '5-axis VMC', travel: '762 x 508 x 508 mm, cradle table dia 500 mm, B-axis tilt +110° / -35°', image: img('machines/machine-haas-umc750', 'Haas UMC 750 SS') },
  { name: 'Haas VF-5XT/40', type: 'VMC with 5th axis', travel: '1524 x 660 x 635 mm, 5th-axis trunnion', image: img('machines/machine-haas-vf5xt', 'Haas VF-5XT/40') },
  { name: 'Haas VM 6', type: 'VMC with 4th axis', travel: '1626 x 813 x 762 mm, 4th-axis rotary table', image: img('machines/machine-haas-vm6', 'Haas VM 6') },
  { name: 'Haas VF-4', type: 'VMC with 4th axis / 3-axis', travel: '1250 x 508 x 508 mm', image: img('machines/machine-haas-vf4', 'Haas VF-4') },
  { name: 'Haas VF-5/40', type: '3-axis VMC', travel: '1270 x 660 x 635 mm', image: img('machines/machine-haas-vf5-40', 'Haas VF-5/40') },
  { name: 'Haas VF-2', type: 'VMC with 4th axis', travel: '762 x 406 x 508 mm, 4th-axis rotary table', image: img('machines/machine-haas-vf2', 'Haas VF-2') },
  { name: 'Maple MA-850', type: '3-axis VMC', travel: '800 x 520 x 550 mm', image: img('machines/machine-maple-ma850', 'Maple MA-850') },
  { name: 'Hyundai WIA KF4600 II', type: '4-axis VMC', travel: '900 x 460 x 560 mm, 4th-axis rotary table', image: img('machines/machine-hyundai-kf4600', 'Hyundai WIA KF4600 II') },
  { name: 'Phillips PVM 1165', type: 'VMC with 4th axis', travel: '1100 x 650 x 600 mm', image: img('machines/machine-phillips-pvm1165', 'Phillips PVM 1165') },
  { name: 'DX 200', type: 'CNC lathe', travel: 'Max cutting dia 350 mm, max cutting length 310 mm', image: img('machines/machine-dx200-lathe', 'DX 200 CNC lathe') },
];

export const QUALITY_EQUIPMENT: QualityItem[] = [
  {
    name: 'Carl Zeiss 3D CMM',
    detail:
      'Contura G2 10/16/6 RDS. X 1000 x Y 1600 x Z 600 mm. CAD-supported measurement and evaluation, with Computer Aided Accuracy (CAA) calibration mode.',
    image: img('quality/quality-zeiss-cmm', 'Carl Zeiss Contura G2 CMM'),
  },
  {
    name: 'Omega VMM OPTI-COM VMM 3D',
    detail:
      'Cross table 500 x 300 mm with travel X 250 x Y 150 x Z 150 mm. Optical magnification 24x to 125x with 3D vision measurement software.',
    image: img('quality/quality-omega-vmm', 'Omega OPTI-COM video measuring machine'),
  },
  {
    name: 'Mitutoyo Surftest SJ-210',
    detail: 'Surface roughness tester for verifying machined surface finish.',
    image: img('quality/quality-surftest', 'Mitutoyo Surftest SJ-210 roughness tester'),
  },
  {
    name: '2D Height Gauge ULTIMA M 700',
    detail: 'Precision 2D height gauge with EL 100 controller.',
    image: img('quality/quality-height-gauge', 'ULTIMA M 700 2D height gauge'),
  },
  {
    name: 'Digital height gauge',
    detail: 'Digital height gauge for layout and dimensional checks.',
    image: img('quality/quality-digital-height-gauge', 'Digital height gauge'),
  },
  {
    name: 'Digital vernier',
    detail: 'Digital vernier calipers for shop-floor measurement.',
    image: img('quality/quality-vernier', 'Digital vernier caliper'),
  },
  {
    name: 'Micrometer',
    detail: 'Digital micrometers for precision dimension checks.',
    image: img('quality/quality-micrometer', 'Digital micrometer'),
  },
];

export const GAUGE_ROOM = [
  'Granite surface table',
  'Standard pin set',
  'Dial indicator',
  'Slip gauge working set, 82 pcs',
  'Bevel protractor',
  'Bore gauges',
  'Radius gauge',
  'Feeler gauge',
];
