import React from 'react';
import { GridIcon, ListIcon, SearchIcon } from './Icons';

export function FilterBar({
  medium,
  onMediumChange,
  genre,
  onGenreChange,
  availableGenres,
  query,
  onQueryChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  resultCount,
  totalCount,
}) {
  return (
    <section className="filter-bar" aria-label="Filter dan pencarian koleksi">
      <div className="filter-row">
        <div className="chip-group" role="tablist" aria-label="Filter medium">
          {[
            { id: 'all', label: 'Semua' },
            { id: 'film', label: 'Film' },
            { id: 'music', label: 'Musik' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              data-medium={opt.id}
              className={`chip ${medium === opt.id ? 'is-active' : ''}`}
              onClick={() => onMediumChange(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="filter-controls">
          <div className="search-box">
            <SearchIcon width={14} height={14} />
            <input
              type="search"
              className="search-input"
              placeholder="Cari judul, kreator..."
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              aria-label="Cari dalam koleksi"
            />
          </div>

          <select
            className="select-input"
            value={genre}
            onChange={(e) => onGenreChange(e.target.value)}
            aria-label="Filter genre"
          >
            <option value="all">Semua Genre</option>
            {availableGenres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>

          <select
            className="select-input"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Urutkan koleksi"
          >
            <option value="latest">Terbaru Dicatat</option>
            <option value="rating">Rating Tertinggi</option>
            <option value="year">Tahun Rilis</option>
            <option value="title">Judul (A–Z)</option>
          </select>

          <div className="view-toggle" role="group" aria-label="Mode tampilan">
            <button
              type="button"
              className={viewMode === 'shelf' ? 'is-active' : ''}
              onClick={() => onViewModeChange('shelf')}
              title="Tampilan Rak"
            >
              <GridIcon width={14} height={14} />
              <span>Rak</span>
            </button>
            <button
              type="button"
              className={viewMode === 'index' ? 'is-active' : ''}
              onClick={() => onViewModeChange('index')}
              title="Tampilan Indeks"
            >
              <ListIcon width={14} height={14} />
              <span>Indeks</span>
            </button>
          </div>
        </div>
      </div>

      <div className="filter-summary">
        Menampilkan {resultCount} dari {totalCount} catatan tersimpan
      </div>
    </section>
  );
}
