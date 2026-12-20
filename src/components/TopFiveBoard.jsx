import React, { useState } from 'react';
import { Artwork } from './Artwork';
import { RatingStamp } from './RatingStamp';
import { ArrowDownIcon, ArrowUpIcon, GripIcon } from './Icons';
import { SITE_CONFIG } from '../config/siteConfig';

export function TopFiveBoard({
  items,
  topFive,
  onReorder,
  onUpdateNote,
  onSwapSlot,
  onOpenItem,
}) {
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);

  const itemMap = new Map(items.map((item) => [item.id, item]));

  const handleDragStart = (idx) => {
    setDragIndex(idx);
  };

  const handleDragOver = (e, idx) => {
    e.preventDefault();
    if (overIndex !== idx) setOverIndex(idx);
  };

  const handleDrop = (idx) => {
    if (dragIndex !== null && dragIndex !== idx) {
      onReorder(dragIndex, idx);
    }
    setDragIndex(null);
    setOverIndex(null);
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    setOverIndex(null);
  };

  return (
    <section aria-label="Peringkat Top 5 tahun ini">
      <header className="section-head">
        <div>
          <span className="eyebrow">Kurasi Personal · {SITE_CONFIG.issueYear}</span>
          <h2>Top 5 Tahun Ini</h2>
        </div>
        <p>
          Geser kartu lewat ikon titik untuk mengubah urutan peringkat. Di layar sentuh,
          gunakan tombol panah naik atau turun.
        </p>
      </header>

      <div className="top5-hint">
        <span>Semua perubahan urutan, pilihan karya, dan catatan otomatis tersimpan di browser.</span>
        <span className="eyebrow">{topFive.length} Slot Aktif</span>
      </div>

      <div className="top5-list">
        {topFive.map((slot, idx) => {
          const item = itemMap.get(slot.itemId);
          if (!item) return null;

          const rowClasses = [
            'top5-row',
            dragIndex === idx ? 'is-dragging' : '',
            overIndex === idx && dragIndex !== idx ? 'is-drop-target' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <article
              key={`${slot.itemId}-${idx}`}
              className={rowClasses}
              draggable
              onDragStart={() => handleDragStart(idx)}
              onDragOver={(e) => handleDragOver(e, idx)}
              onDrop={() => handleDrop(idx)}
              onDragEnd={handleDragEnd}
            >
              <div className="top5-rank-col" title="Tarik untuk mengubah posisi">
                <span className="top5-rank-num">0{idx + 1}</span>
                <GripIcon width={15} height={15} />
              </div>

              <div className="top5-thumb" onClick={() => onOpenItem(item.id)}>
                <Artwork item={item} compact />
              </div>

              <div className="top5-content">
                <div className="top5-title-line">
                  <button
                    type="button"
                    className="top5-title-btn"
                    onClick={() => onOpenItem(item.id)}
                  >
                    {item.title}
                  </button>
                  <span className={`badge-medium ${item.type}`}>
                    {item.type === 'film' ? 'Film' : 'Album'}
                  </span>
                </div>

                <div className="top5-creator">
                  {item.creator} · {item.year}
                </div>

                <input
                  type="text"
                  className="top5-note-input"
                  value={slot.note}
                  placeholder="Tulis catatan singkat kenapa karya ini masuk Top 5..."
                  onChange={(e) => onUpdateNote(idx, e.target.value)}
                  aria-label={`Catatan kurator peringkat ${idx + 1}`}
                />
              </div>

              <div className="top5-controls">
                <RatingStamp value={item.rating} type={item.type} />
                <div className="top5-move-btns">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onReorder(idx, idx - 1)}
                    disabled={idx === 0}
                    aria-label="Naikkan peringkat"
                  >
                    <ArrowUpIcon width={14} height={14} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onReorder(idx, idx + 1)}
                    disabled={idx === topFive.length - 1}
                    aria-label="Turunkan peringkat"
                  >
                    <ArrowDownIcon width={14} height={14} />
                  </button>
                </div>

                <select
                  className="top5-swap-select"
                  value={slot.itemId}
                  onChange={(e) => onSwapSlot(idx, e.target.value)}
                  aria-label={`Ganti karya di peringkat ${idx + 1}`}
                >
                  {items.map((candidate) => (
                    <option key={candidate.id} value={candidate.id}>
                      {candidate.title}
                    </option>
                  ))}
                </select>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
