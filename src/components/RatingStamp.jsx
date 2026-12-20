import React from 'react';
import { formatRating } from '../utils/formatters';

/**
 * Komponen rating stempel editorial (bisa kelipatan 0.5 dari 0.5 sampai 5.0).
 * Jika prop `onChange` diberikan, pengguna bisa mengklik sisi kiri/kanan tiap titik.
 */
export function RatingStamp({ value = 0, type = 'film', size = 'md', onChange, showValue = true }) {
  const color = type === 'music' ? 'var(--music)' : 'var(--film)';
  const interactive = typeof onChange === 'function';

  return (
    <div
      className={`rating-stamp ${interactive ? 'is-interactive' : ''} ${size === 'lg' ? 'is-lg' : ''}`}
      style={{ '--stamp-color': color }}
      aria-label={`Rating ${formatRating(value)} dari 5`}
    >
      <div className="rating-stamp-dots">
        {[1, 2, 3, 4, 5].map((index) => {
          const isFull = value >= index;
          const isHalf = !isFull && value >= index - 0.5;
          const stateClass = isFull ? 'is-full' : isHalf ? 'is-half' : '';

          if (!interactive) {
            return <span key={index} className={`rating-pip ${stateClass}`} aria-hidden="true" />;
          }

          return (
            <span key={index} className={`rating-pip ${stateClass}`}>
              <button
                type="button"
                className="rating-pip-half-hit left"
                title={`Beri rating ${index - 0.5}`}
                aria-label={`Beri rating ${index - 0.5}`}
                onClick={() => onChange(index - 0.5)}
              />
              <button
                type="button"
                className="rating-pip-half-hit right"
                title={`Beri rating ${index}`}
                aria-label={`Beri rating ${index}`}
                onClick={() => onChange(index)}
              />
            </span>
          );
        })}
      </div>
      {showValue && <span className="rating-stamp-value">{formatRating(value)}</span>}
    </div>
  );
}
