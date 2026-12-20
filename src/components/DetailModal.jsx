import React, { useEffect } from 'react';
import { Artwork } from './Artwork';
import { RatingStamp } from './RatingStamp';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CloseIcon,
  EditIcon,
  TrashIcon,
} from './Icons';
import { formatDateID } from '../utils/formatters';

export function DetailModal({
  item,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
  onRate,
  onEdit,
  onDelete,
}) {
  // Keyboard shortcut: Esc tutup, ← / → pindah item
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Detail ${item.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article className="modal-spread">
        <div className="modal-spread-visual">
          <div className="modal-cover-box">
            <Artwork item={item} showVinyl spinVinyl />
          </div>

          <div className="modal-nav-row">
            <button
              type="button"
              className="icon-btn"
              onClick={onPrev}
              disabled={totalCount <= 1}
              aria-label="Item sebelumnya"
            >
              <ArrowLeftIcon />
            </button>
            <span>
              {currentIndex + 1} / {totalCount}
            </span>
            <button
              type="button"
              className="icon-btn"
              onClick={onNext}
              disabled={totalCount <= 1}
              aria-label="Item berikutnya"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <div className="modal-spread-body">
          <div className="modal-top-bar">
            <span className={`badge-medium ${item.type}`}>
              {item.type === 'film' ? 'Film' : 'Album Musik'}
            </span>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Tutup detail">
              <CloseIcon />
            </button>
          </div>

          <h2 className="modal-title">{item.title}</h2>
          <p className="modal-subtitle">
            {item.creator} · {item.year}
          </p>

          <div className="modal-rating-box">
            <span className="eyebrow">Stempel Rating (klik setengah kiri/kanan titik)</span>
            <RatingStamp
              value={item.rating}
              type={item.type}
              size="lg"
              onChange={(val) => onRate(item.id, val)}
            />
          </div>

          {item.pullQuote && (
            <blockquote className={`modal-pullquote ${item.type === 'music' ? 'is-music' : ''}`}>
              “{item.pullQuote}”
            </blockquote>
          )}

          <p className="modal-review">{item.review || 'Belum ada ulasan tertulis.'}</p>

          <dl className="modal-facts">
            <div>
              <dt>Genre</dt>
              <dd>{item.genre}</dd>
            </div>
            <div>
              <dt>Durasi / Format</dt>
              <dd>{item.runtime || '—'}</dd>
            </div>
            <div>
              <dt>Tanggal Dicatat</dt>
              <dd>{formatDateID(item.dateLogged, true)}</dd>
            </div>
          </dl>

          <div className="modal-actions">
            <button type="button" className="btn btn-danger btn-sm" onClick={() => onDelete(item.id)}>
              <TrashIcon width={14} height={14} />
              <span>Hapus</span>
            </button>

            <button type="button" className="btn btn-primary btn-sm" onClick={() => onEdit(item)}>
              <EditIcon width={14} height={14} />
              <span>Edit Catatan</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
