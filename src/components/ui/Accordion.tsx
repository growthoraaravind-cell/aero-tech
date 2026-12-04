import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { LuChevronDown } from 'react-icons/lu';

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

interface Props {
  items: AccordionItem[];
  defaultOpen?: string;
  className?: string;
}

export function Accordion({ items, defaultOpen, className = '' }: Props) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  const base = useId();
  return (
    <div className={`accordion ${className}`.trim()}>
      {items.map((it) => {
        const isOpen = open === it.id;
        const panelId = `${base}-${it.id}-panel`;
        const btnId = `${base}-${it.id}-btn`;
        return (
          <div className={`accordion__item ${isOpen ? 'is-open' : ''}`} key={it.id}>
            <h3 className="accordion__head">
              <button
                id={btnId}
                type="button"
                className="accordion__btn"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : it.id)}
              >
                <span>{it.title}</span>
                <LuChevronDown aria-hidden="true" className="accordion__chev" />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className="accordion__panel"
              hidden={!isOpen}
            >
              <div className="accordion__content">{it.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
