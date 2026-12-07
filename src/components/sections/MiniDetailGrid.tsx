import { Link } from 'react-router-dom';
import type { MiniItem } from '@/data/content';
import { Reveal } from '@/components/ui/Reveal';

interface Props {
  items: MiniItem[];
  id: string;
}

export function MiniDetailGrid({ items, id }: Props) {
  return (
    <div id={id} className="container cx-mini-wrap">
      <div className="cx-mini-grid">
        {items.map((item, i) => (
          <Reveal as="article" key={item.slug} delay={(i % 3) * 0.08} className="cx-mini-card">
            <Link to={`/products/${item.slug}`} className="cx-mini-link" aria-label={`View ${item.name} details`}>
              <img src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} loading="lazy" decoding="async" />
              <h3>{item.name}</h3>
              <p className="cx-mini-tag">{item.tag}</p>
              <p>{item.text}</p>
              <span className="cx-product-more">View product details</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
