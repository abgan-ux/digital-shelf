import React from 'react';
import { Artwork } from './Artwork';
import { RatingStamp } from './RatingStamp';
import { formatDateID } from '../utils/formatters';

export function ShelfGrid({ items, onOpenItem, onResetFilters }) {
  if (!items.length) {
    return (
      <div className="empty-state">
        <h3>Tidak ada catatan yang cocok</h3>
        <p>Coba ganti kata kunci pencarian atau reset filter genre dan medium.</p>
        <button type="button" className="btn btn-ghost" onClick={onResetFilters}>
          Reset Filter
        </button>
      </div>
    );
  }

  return (
    <div className="shelf-grid">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className="shelf-card"
          onClick={() => onOpenItem(item.id)}
        >
          <div className="shelf-card-stage">
            <div className="shelf-card-artwork">
              <Artwork item={item} showVinyl />
            </div>
          </div>

          <div className="shelf-card-meta">
            <span className={`badge-medium ${item.type}`}>
              {item.type === 'film' ? 'Film' : 'Album'}
            </span>
            <span className="eyebrow">{formatDateID(item.dateLogged, true)}</span>
          </div>

          <h3 className="shelf-card-title">{item.title}</h3>
          <p className="shelf-card-sub">
            {item.creator} · {item.year}
          </p>
          <RatingStamp value={item.rating} type={item.type} />
        </button>
      ))}
    </div>
  );
}
