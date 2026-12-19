import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/* ---------------------------------------------------------------------------
 * ORGANISATION STRUCTURE (redrawn from the corporate deck)
 * Desktop: animated SVG. Mobile: the same data as a nested list.
 * ------------------------------------------------------------------------- */

interface Dept {
  name: string;
  subs?: string[];
}
interface Branch {
  title: string;
  depts: Dept[];
}

const BRANCHES: Branch[] = [
  {
    title: 'COO',
    depts: [{ name: 'Business Development' }, { name: 'Finance' }, { name: 'HR' }, { name: 'Purchase' }, { name: 'IT' }],
  },
  {
    title: 'VP Operations',
    depts: [
      { name: 'PPC' },
      { name: 'Methods and Tool Engineering', subs: ['CAD/CAM', 'Tooling'] },
      { name: 'Production and Machine Shop', subs: ['CNC Milling', 'CNC Turning', 'Bench', 'Conventional'] },
      { name: 'Stores', subs: ['Material Stores', 'Tool Crib', 'Packing', 'Dispatch'] },
      { name: 'Plant Maintenance' },
    ],
  },
  {
    title: 'MR and QA',
    depts: [{ name: 'Quality Control', subs: ['CMM', 'View Room', 'In-Process'] }],
  },
];

const COL_X = [20, 435, 850];
const COL_W = 330;
const DEPT_H = 40;
const DEPT_H_SUB = 62;
const GAP = 14;

const P = (d: string, delay: number, reduced: boolean) => (
  <motion.path
    d={d}
    fill="none"
    stroke="var(--brand-500)"
    strokeWidth={2}
    strokeLinecap="round"
    initial={reduced ? false : { opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
  />
);

export function OrgChart() {
  const reduced = useReducedMotion();
  const fade = (delay: number) =>
    reduced ? {} : { initial: { opacity: 0, y: 10 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay } };

  const leaderY = 250;
  const startY = leaderY + 70;
  const heights = BRANCHES.map((b) => b.depts.reduce((s, d) => s + (d.subs ? DEPT_H_SUB : DEPT_H) + GAP, 0));
  const H = startY + Math.max(...heights) + 20;

  return (
    <figure className="org">
      <svg className="org__svg" viewBox={`0 0 1200 ${H}`} role="img" aria-labelledby="org-title org-desc">
        <title id="org-title">Organisation structure of Aero Platina Technologies Private Limited</title>
        <desc id="org-desc">
          President and Founder and CEO lead the COO, VP Operations and MR and QA, each with their departments.
        </desc>

        {P('M600 82 V120', 0.1, reduced)}
        {P('M600 160 V200', 0.3, reduced)}
        {P('M600 200 H185 V250', 0.5, reduced)}
        {P('M600 200 V250', 0.5, reduced)}
        {P('M600 200 H1015 V250', 0.5, reduced)}

        <motion.g {...fade(0)}>
          <rect x="480" y="40" width="240" height="42" rx="10" className="org__top" />
          <text x="600" y="66" textAnchor="middle" className="org__txt org__txt--top">President</text>
        </motion.g>
        <motion.g {...fade(0.2)}>
          <rect x="480" y="120" width="240" height="42" rx="10" className="org__top" />
          <text x="600" y="146" textAnchor="middle" className="org__txt org__txt--top">Founder and CEO</text>
        </motion.g>

        {BRANCHES.map((b, bi) => {
          const x = COL_X[bi];
          const cx = x + COL_W / 2;
          let y = startY;
          const spineX = x + 14;
          const total = heights[bi] - GAP;
          return (
            <g key={b.title}>
              <motion.g {...fade(0.5 + bi * 0.1)}>
                <rect x={x} y={leaderY} width={COL_W} height={46} rx="10" className="org__lead" />
                <text x={cx} y={leaderY + 29} textAnchor="middle" className="org__txt org__txt--lead">
                  {b.title}
                </text>
              </motion.g>
              {P(`M${spineX} ${leaderY + 46} V${startY + total - 20}`, 0.7 + bi * 0.1, reduced)}
              {b.depts.map((d, di) => {
                const h = d.subs ? DEPT_H_SUB : DEPT_H;
                const top = y;
                y += h + GAP;
                return (
                  <g key={d.name}>
                    {P(`M${spineX} ${top + 20} H${x + 34}`, 0.9 + di * 0.08, reduced)}
                    <motion.g {...fade(0.9 + di * 0.08)}>
                      <rect x={x + 34} y={top} width={COL_W - 34} height={h} rx="8" className="org__dept" />
                      <text x={x + 48} y={top + 25} className="org__txt org__txt--dept">
                        {d.name}
                      </text>
                      {d.subs ? (
                        <text x={x + 48} y={top + 48} className="org__txt org__txt--sub">
                          {d.subs.join(' · ')}
                        </text>
                      ) : null}
                    </motion.g>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>

      {/* Mobile / assistive alternative */}
      <div className="org__list">
        <p className="org__list-top">President</p>
        <p className="org__list-top">Founder and CEO</p>
        <ul>
          {BRANCHES.map((b) => (
            <li key={b.title}>
              <strong>{b.title}</strong>
              <ul>
                {b.depts.map((d) => (
                  <li key={d.name}>
                    {d.name}
                    {d.subs ? <span className="org__list-sub">{d.subs.join(', ')}</span> : null}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="sr-only">Organisation structure of Aero Platina Technologies Private Limited</figcaption>
    </figure>
  );
}

/* ---------------------------------------------------------------------------
 * PROCESS FLOW: Customer > RFQ > Contract review > Planning > Stores >
 * Production > Final inspection > Dispatch > back to Customer
 * ------------------------------------------------------------------------- */

interface FlowNode {
  label: string;
  note: string;
  x: number;
  y: number;
}

const FLOW: FlowNode[] = [
  { label: 'Customer', note: 'Drawing and requirement', x: 120, y: 90 },
  { label: 'RFQ', note: 'Request for quotation', x: 360, y: 90 },
  { label: 'Contract Review', note: 'Feasibility and terms', x: 600, y: 90 },
  { label: 'Planning', note: 'Process and schedule', x: 840, y: 90 },
  { label: 'Stores', note: 'Material and tool issue', x: 1080, y: 90 },
  { label: 'Production', note: 'CNC machining and assembly', x: 1080, y: 290 },
  { label: 'Final Inspection', note: 'CMM and quality check', x: 840, y: 290 },
  { label: 'Dispatch', note: 'Packing and shipment', x: 600, y: 290 },
  { label: 'Customer', note: 'Delivery and feedback', x: 360, y: 290 },
];

export function ProcessFlow() {
  const reduced = useReducedMotion();
  const W = 190;
  const Hh = 78;
  return (
    <figure className="flow">
      <svg className="flow__svg" viewBox="0 0 1200 400" role="img" aria-labelledby="flow-title flow-desc">
        <title id="flow-title">Aero Platina Technologies Private Limited process flow</title>
        <desc id="flow-desc">
          Customer, RFQ, contract review, planning, stores, production, final inspection, dispatch, and back to the customer.
        </desc>
        <defs>
          <marker id="flow-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--brand-500)" />
          </marker>
        </defs>
        {FLOW.slice(0, -1).map((n, i) => {
          const m = FLOW[i + 1];
          let d: string;
          if (i === 4) d = `M${n.x} ${n.y + Hh / 2} V${m.y - Hh / 2 - 4}`;
          else if (i < 4) d = `M${n.x + W / 2} ${n.y} H${m.x - W / 2 - 4}`;
          else d = `M${n.x - W / 2} ${n.y} H${m.x + W / 2 + 4}`;
          return (
            <motion.path
              key={`l-${i}`}
              d={d}
              fill="none"
              stroke="var(--brand-500)"
              strokeWidth={2.5}
              strokeDasharray="7 6"
              markerEnd="url(#flow-arrow)"
              className="flow__line"
              initial={reduced ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.25 }}
            />
          );
        })}
        {FLOW.map((n, i) => (
          <motion.g
            key={`n-${i}`}
            initial={reduced ? false : { opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.25 }}
            style={{ transformOrigin: `${n.x}px ${n.y}px` }}
          >
            <rect x={n.x - W / 2} y={n.y - Hh / 2} width={W} height={Hh} rx="14" className={i === 0 || i === FLOW.length - 1 ? 'flow__node flow__node--end' : 'flow__node'} />
            <circle cx={n.x - W / 2 + 22} cy={n.y - Hh / 2 + 22} r="13" className="flow__num" />
            <text x={n.x - W / 2 + 22} y={n.y - Hh / 2 + 27} textAnchor="middle" className="flow__numtxt">
              {i + 1}
            </text>
            <text x={n.x + 8} y={n.y - 2} textAnchor="middle" className="flow__label">
              {n.label}
            </text>
            <text x={n.x + 8} y={n.y + 20} textAnchor="middle" className="flow__note">
              {n.note}
            </text>
          </motion.g>
        ))}
        <motion.path
          d="M360 329 C 360 380, 120 380, 120 134"
          fill="none"
          stroke="var(--brand-300)"
          strokeWidth="2.5"
          strokeDasharray="3 8"
          strokeLinecap="round"
          markerEnd="url(#flow-arrow)"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 2.3 }}
        />
      </svg>

      <ol className="flow__list">
        {FLOW.map((n, i) => (
          <li key={`${n.label}-${i}`}>
            <span className="flow__list-num" aria-hidden="true">{i + 1}</span>
            <span>
              <strong>{n.label}</strong>
              <span className="flow__list-note">{n.note}</span>
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="sr-only">Process flow from customer enquiry to delivery</figcaption>
    </figure>
  );
}
