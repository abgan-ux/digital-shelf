import React, { useState, useEffect } from 'react';
import {
  COVER_PATTERNS,
  FILM_GENRES,
  MUSIC_GENRES,
} from '../config/siteConfig';
import { CloseIcon } from './Icons';
import { RatingStamp } from './RatingStamp';
import { createItemId, getTodayISO } from '../utils/formatters';

const DEFAULT_PALETTES = {
  film: ['#2B332A', '#D9A15B', '#F4EDE1'],
  music: ['#183B5B', '#E18A5A', '#F4EFE4'],
};

export function ItemFormModal({ initialItem, onSave, onClose }) {
  const isEditing = Boolean(initialItem);

  const [form, setForm] = useState(() => {
    if (initialItem) {
      return {
        ...initialItem,
        palette: initialItem.palette || DEFAULT_PALETTES[initialItem.type],
      };
    }
    return {
      type: 'film',
      title: '',
      creator: '',
      year: new Date().getFullYear(),
      genre: FILM_GENRES[0],
      rating: 4.0,
      dateLogged: getTodayISO(),
      runtime: '',
      pullQuote: '',
      review: '',
      pattern: 'swiss',
      palette: [...DEFAULT_PALETTES.film],
      coverUrl: '',
      featured: false,
    };
  });

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const genres = form.type === 'music' ? MUSIC_GENRES : FILM_GENRES;

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleTypeChange = (nextType) => {
    const nextGenres = nextType === 'music' ? MUSIC_GENRES : FILM_GENRES;
    setForm((prev) => ({
      ...prev,
      type: nextType,
      genre: nextGenres.includes(prev.genre) ? prev.genre : nextGenres[0],
      palette: isEditing ? prev.palette : [...DEFAULT_PALETTES[nextType]],
    }));
  };

  const updateColor = (idx, hex) => {
    setForm((prev) => {
      const next = [...prev.palette];
      next[idx] = hex;
      return { ...prev, palette: next };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.creator.trim()) return;

    const payload = {
      ...form,
      id: isEditing ? form.id : createItemId(form.type, form.title),
      title: form.title.trim(),
      creator: form.creator.trim(),
      year: Number(form.year) || new Date().getFullYear(),
      runtime: form.runtime.trim() || (form.type === 'film' ? '— mnt' : 'Album'),
      pullQuote: form.pullQuote.trim(),
      review: form.review.trim(),
      coverUrl: form.coverUrl.trim(),
    };
    onSave(payload, isEditing);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? 'Edit catatan' : 'Tambah catatan baru'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form className="modal-form" onSubmit={handleSubmit}>
        <div className="modal-top-bar" style={{ marginBottom: 0 }}>
          <h2>{isEditing ? 'Edit Catatan' : 'Catat ke Rak'}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Tutup form">
            <CloseIcon />
          </button>
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="f-type">Medium</label>
            <select
              id="f-type"
              value={form.type}
              onChange={(e) => handleTypeChange(e.target.value)}
            >
              <option value="film">Film</option>
              <option value="music">Album Musik</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="f-genre">Genre</label>
            <select
              id="f-genre"
              value={form.genre}
              onChange={(e) => updateField('genre', e.target.value)}
            >
              {genres.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field is-full">
            <label htmlFor="f-title">Judul {form.type === 'film' ? 'Film' : 'Album'} *</label>
            <input
              id="f-title"
              type="text"
              required
              placeholder={form.type === 'film' ? 'mis. Past Lives' : 'mis. Modal Soul'}
              value={form.title}
              onChange={(e) => updateField('title', e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="f-creator">
              {form.type === 'film' ? 'Sutradara *' : 'Artis / Band *'}
            </label>
            <input
              id="f-creator"
              type="text"
              required
              placeholder={form.type === 'film' ? 'mis. Celine Song' : 'mis. Nujabes'}
              value={form.creator}
              onChange={(e) => updateField('creator', e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="f-year">Tahun Rilis</label>
            <input
              id="f-year"
              type="number"
              min="1900"
              max="2035"
              value={form.year}
              onChange={(e) => updateField('year', e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="f-date">Tanggal Dicatat</label>
            <input
              id="f-date"
              type="date"
              value={form.dateLogged}
              onChange={(e) => updateField('dateLogged', e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="f-runtime">
              {form.type === 'film' ? 'Durasi' : 'Jumlah Trek / Durasi'}
            </label>
            <input
              id="f-runtime"
              type="text"
              placeholder={form.type === 'film' ? '120 mnt' : '12 trek · 44 mnt'}
              value={form.runtime}
              onChange={(e) => updateField('runtime', e.target.value)}
            />
          </div>

          <div className="form-field is-full">
            <label>Rating Editorial</label>
            <RatingStamp
              value={form.rating}
              type={form.type}
              size="lg"
              onChange={(val) => updateField('rating', val)}
            />
          </div>

          <div className="form-field is-full">
            <label htmlFor="f-quote">Kutipan Pendek (Pull Quote)</label>
            <input
              id="f-quote"
              type="text"
              placeholder="Satu kalimat yang paling membekas..."
              value={form.pullQuote}
              onChange={(e) => updateField('pullQuote', e.target.value)}
            />
          </div>

          <div className="form-field is-full">
            <label htmlFor="f-review">Ulasan Singkat</label>
            <textarea
              id="f-review"
              placeholder="Ceritakan apa yang terasa menonjol dari karya ini..."
              value={form.review}
              onChange={(e) => updateField('review', e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="f-pattern">Pola Sampul Prosedural</label>
            <select
              id="f-pattern"
              value={form.pattern}
              onChange={(e) => updateField('pattern', e.target.value)}
            >
              {COVER_PATTERNS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="f-cover">URL Cover / Poster (Opsional)</label>
            <input
              id="f-cover"
              type="text"
              placeholder="/covers/poster.jpg atau https://..."
              value={form.coverUrl}
              onChange={(e) => updateField('coverUrl', e.target.value)}
            />
          </div>

          <div className="form-field is-full">
            <label>Palet Warna Sampul</label>
            <div className="color-row">
              <label className="color-chip-input">
                <input
                  type="color"
                  value={form.palette[0]}
                  onChange={(e) => updateColor(0, e.target.value)}
                />
                <span>Dasar</span>
              </label>
              <label className="color-chip-input">
                <input
                  type="color"
                  value={form.palette[1]}
                  onChange={(e) => updateColor(1, e.target.value)}
                />
                <span>Aksen</span>
              </label>
              <label className="color-chip-input">
                <input
                  type="color"
                  value={form.palette[2]}
                  onChange={(e) => updateColor(2, e.target.value)}
                />
                <span>Teks</span>
              </label>
            </div>
          </div>
        </div>

        <div className="form-footer">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Batal
          </button>
          <button type="submit" className="btn btn-primary">
            {isEditing ? 'Simpan Perubahan' : 'Tambahkan ke Rak'}
          </button>
        </div>
      </form>
    </div>
  );
}
