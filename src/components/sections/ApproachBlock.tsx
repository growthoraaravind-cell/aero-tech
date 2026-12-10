import { Reveal } from '@/components/ui/Reveal';
import type { ApproachItem } from '@/data/servicesIndustries';

interface Props {
  title: string;
  items: ApproachItem[];
}

export function ApproachBlock({ title, items }: Props) {
  return (
    <Reveal className="si-approach-wrap">
      <div className="si-approach">
        <h3>{title}</h3>
        <ul className="si-approach-list">
          {items.map((item) => (
            <li key={item.lead}>
              <span className="si-approach-lead">{item.lead}</span>
              {item.description ? <span className="si-approach-description">{item.description}</span> : null}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
