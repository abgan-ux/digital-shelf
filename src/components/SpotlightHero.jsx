import React from 'react';
import { Artwork } from './Artwork';
import { RatingStamp } from './RatingStamp';
import { calculateAverageRating, formatDateID } from '../utils/formatters';

export function SpotlightHero({ item, items, onOpenItem }) {
  if (!item) return null;

  const filmCount = items.filter((i) => i.type === 'film').length;
  const musicCount = items.filter((i) => i.type === 'music').length;
  const avg = calculateAverageRating(items);

  return (
    <section className="spotlight" aria-label="Sorotan pilihan redaksi">
      <div>
        <div className="spotlight-kicker">
          <span className="eyebrow">Sorotan Pilihan</span>
          <span className={`badge-medium ${item.type}`}>
            {item.type === 'film' ? 'Film' : 'Album'}
          </span>
          <span className="eyebrow">· {formatDateID(item.dateLogged, true)}</span>
        </div>

        <h1 className="spotlight-title">{item.title}</h1>
        <p className="spotlight-creator">
          {item.creator} — {item.year} · {item.genre} · {item.runtime}
        </p>

        {item.pullQuote && (
          <blockquote className="spotlight-quote">“{item.pullQuote}”</blockquote>
        )}

        <div className="spotlight-meta">
          <RatingStamp value={item.rating} type={item.type} size="lg" />
          <button type="button" className="btn btn-accent" onClick={() => onOpenItem(item.id)}>
            Baca Ulasan Lengkap
          </button>
        </div>

        <div className="spotlight-stat-grid">
          <div className="spotlight-stat">
            <strong>{String(filmCount).padStart(2, '0')}</strong>
            <span>Film</span>
          </div>
          <div className="spotlight-stat">
            <strong>{String(musicCount).padStart(2, '0')}</strong>
            <span>Album</span>
          </div>
          <div className="spotlight-stat">
            <strong>{avg}</strong>
            <span>Rata-Rata</span>
          </div>
        </div>
      </div>

      <div className="spotlight-cover-wrap">
        <button
          type="button"
          className="spotlight-cover-btn"
          onClick={() => onOpenItem(item.id)}
          aria-label={`Buka detail ${item.title}`}
        >
          <Artwork item={item} showVinyl />
        </button>
      </div>
    </section>
  );
}
