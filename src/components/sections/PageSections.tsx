import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LuEye, LuTarget, LuUsers } from 'react-icons/lu';
import { CORE_VALUES, COMPANY } from '@/data/company';
import { TEAM } from '@/data/team';
import { MACHINERY_LIST, QUALITY_EQUIPMENT, GAUGE_ROOM } from '@/data/machines';
import { Reveal } from '@/components/ui/Reveal';
import { ShapeImage } from '@/components/ui/ShapeImage';
import { TiltCard } from '@/components/ui/TiltCard';
import { inspectionItems, machines } from '@/data/content';

export function MissionVision() {
  return (
    <div className="grid grid--2 mv">
      <Reveal direction="left">
        <TiltCard className="mv-card">
          <span className="mv-card__icon" aria-hidden="true">
            <LuTarget />
          </span>
          <h3>Our Mission</h3>
          <p>{COMPANY.mission}</p>
        </TiltCard>
      </Reveal>
      <Reveal direction="right">
        <TiltCard className="mv-card">
          <span className="mv-card__icon" aria-hidden="true">
            <LuEye />
          </span>
          <h3>Our Vision</h3>
          <p>{COMPANY.vision}</p>
        </TiltCard>
      </Reveal>
    </div>
  );
}

/** Flip cards: front shows the icon and title, back shows the description. Tap or focus to flip. */
export function CoreValuesGrid() {
  const [flipped, setFlipped] = useState<string | null>(null);
  return (
    <ul className="grid grid--3 values">
      {CORE_VALUES.map((v, i) => {
        const on = flipped === v.title;
        return (
          <Reveal as="li" key={v.title} delay={(i % 3) * 0.1}>
            <button
              type="button"
              className={`flip ${on ? 'is-flipped' : ''}`}
              onClick={() => setFlipped(on ? null : v.title)}
              onBlur={() => setFlipped((f) => (f === v.title ? null : f))}
              aria-pressed={on}
              aria-label={`${v.title}. ${v.text}`}
            >
              <span className="flip__inner">
                <span className="flip__face flip__front" aria-hidden="true">
                  <span className="flip__icon">
                    <v.icon />
                  </span>
                  <span className="flip__title">{v.title}</span>
                  <span className="flip__hint">Tap to read</span>
                </span>
                <span className="flip__face flip__back" aria-hidden="true">
                  <span className="flip__title flip__title--sm">{v.title}</span>
                  <span className="flip__text">{v.text}</span>
                </span>
              </span>
            </button>
          </Reveal>
        );
      })}
    </ul>
  );
}

export function TeamGrid() {
  return (
    <ul className="grid grid--3 team">
      {TEAM.map((m, i) => (
        <Reveal as="li" key={m.name} delay={(i % 3) * 0.1}>
          <TiltCard className="team-card">
            <ShapeImage image={m.image} shape="arch" ratio="4 / 5" focus="center top" />
            <div className="team-card__body">
              <h3>{m.name}</h3>
              <p className="team-card__role">{m.role}</p>
              <p>{m.bio}</p>
              {m.recognition && <p className="team-card__recognition">{m.recognition}</p>}
            </div>
          </TiltCard>
        </Reveal>
      ))}
    </ul>
  );
}

export function TeamStrength() {
  return (
    <div className="strength">
      <span className="strength__icon" aria-hidden="true">
        <LuUsers />
      </span>
      <p>{COMPANY.training.team}</p>
    </div>
  );
}

export function MachineryTable() {
  return (
    <>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Machinery list, scrollable table">
        <table className="data-table">
          <caption className="sr-only">CNC machinery at Aero Platina Technologies Private Limited with type and travel or capacity</caption>
          <thead>
            <tr>
              <th scope="col">Machine</th>
              <th scope="col">Type</th>
              <th scope="col">Travel / capacity</th>
            </tr>
          </thead>
          <tbody>
            {MACHINERY_LIST.map((m) => {
              const product = machines.find((item) => item.name === m.name);
              return (
                <tr key={m.name}>
                  <th scope="row">
                    {product ? <Link to={`/products/${product.slug}`}>{m.name}</Link> : m.name}
                  </th>
                <td>{m.type}</td>
                <td>{m.travel}</td>
              </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <ul className="grid grid--4 machine-grid">
        {MACHINERY_LIST.map((m, i) => {
          const product = machines.find((item) => item.name === m.name);
          return (
            <Reveal as="li" key={m.name} delay={(i % 4) * 0.08}>
              {product ? (
                <Link to={`/products/${product.slug}`} className="cx-product-link">
                  <figure className="machine-fig">
                    <ShapeImage image={m.image} shape="rounded" ratio="4 / 3" />
                    <figcaption>
                      <strong>{m.name}</strong>
                      <span>{m.type}</span>
                    </figcaption>
                  </figure>
                </Link>
              ) : (
                <figure className="machine-fig">
                  <ShapeImage image={m.image} shape="rounded" ratio="4 / 3" />
                  <figcaption>
                    <strong>{m.name}</strong>
                    <span>{m.type}</span>
                  </figcaption>
                </figure>
              )}
            </Reveal>
          );
        })}
      </ul>
    </>
  );
}

export function InspectionEquipment() {
  return (
    <>
      <ul className="grid grid--3 inspect">
        {QUALITY_EQUIPMENT.map((q, i) => {
          const product = inspectionItems.find((item) => item.name === q.name || (q.name.startsWith('Omega') && item.name.startsWith('Omega')));
          return (
            <Reveal as="li" key={q.name} delay={(i % 3) * 0.1}>
              {product ? (
                <Link to={`/products/${product.slug}`} className="cx-product-link">
                  <TiltCard className="inspect-card">
                    {q.image ? <ShapeImage image={q.image} shape="slant" ratio="16 / 10" /> : null}
                    <div className="inspect-card__body">
                      <h3>{q.name}</h3>
                      <p>{q.detail}</p>
                    </div>
                  </TiltCard>
                </Link>
              ) : (
                <TiltCard className="inspect-card">
                  {q.image ? <ShapeImage image={q.image} shape="slant" ratio="16 / 10" /> : null}
                  <div className="inspect-card__body">
                    <h3>{q.name}</h3>
                    <p>{q.detail}</p>
                  </div>
                </TiltCard>
              )}
            </Reveal>
          );
        })}
      </ul>
      <div className="gauges">
        <h3>Calibrated gauge room</h3>
        <ul className="chips">
          {GAUGE_ROOM.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
