import React, { useEffect, useMemo, useState } from 'react';
import { SITE_CONFIG } from './config/siteConfig';
import { INITIAL_ITEMS, INITIAL_TOP_FIVE } from './data/initialCollection';
import { clearState, loadState, saveState } from './utils/storage';
import { filterAndSortItems } from './utils/formatters';

import { Header } from './components/Header';
import { SpotlightHero } from './components/SpotlightHero';
import { FilterBar } from './components/FilterBar';
import { ShelfGrid } from './components/ShelfGrid';
import { IndexTable } from './components/IndexTable';
import { DetailModal } from './components/DetailModal';
import { ItemFormModal } from './components/ItemFormModal';
import { TopFiveBoard } from './components/TopFiveBoard';
import { RecapStudio } from './components/RecapStudio';

const DEFAULT_STATE = {
  items: INITIAL_ITEMS,
  topFive: INITIAL_TOP_FIVE,
};

export default function App() {
  const [store, setStore] = useState(() => loadState(SITE_CONFIG.storageKey, DEFAULT_STATE));
  const [activeTab, setActiveTab] = useState('shelf');

  // Filter Rak Koleksi
  const [medium, setMedium] = useState('all');
  const [genre, setGenre] = useState('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('latest');
  const [viewMode, setViewMode] = useState('shelf');

  // Modal & Notifikasi
  const [selectedId, setSelectedId] = useState(null);
  const [editingItem, setEditingItem] = useState(null); // null = tertutup, {} = tambah baru, item = edit
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toast, setToast] = useState('');

  // Simpan otomatis ke localStorage
  useEffect(() => {
    saveState(SITE_CONFIG.storageKey, store);
  }, [store]);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(window.__shelfToastTimer);
    window.__shelfToastTimer = window.setTimeout(() => setToast(''), 2600);
  };

  // Hitung genre yang tersedia dari data aktif
  const availableGenres = useMemo(() => {
    const set = new Set();
    store.items
      .filter((item) => medium === 'all' || item.type === medium)
      .forEach((item) => set.add(item.genre));
    return [...set].sort((a, b) => a.localeCompare(b, 'id'));
  }, [store.items, medium]);

  // Pastikan genre terpilih masih valid saat medium berubah
  useEffect(() => {
    if (genre !== 'all' && !availableGenres.includes(genre)) {
      setGenre('all');
    }
  }, [availableGenres, genre]);

  const filteredItems = useMemo(
    () => filterAndSortItems(store.items, { medium, genre, query, sortBy }),
    [store.items, medium, genre, query, sortBy]
  );

  // Item sorotan utama (utamakan yang ditandai featured, atau rating tertinggi)
  const spotlightItem = useMemo(
    () => store.items.find((i) => i.featured) || store.items[0] || null,
    [store.items]
  );

  // Navigasi di dalam DetailModal
  const modalPool = filteredItems.some((i) => i.id === selectedId) ? filteredItems : store.items;
  const selectedIndex = modalPool.findIndex((i) => i.id === selectedId);
  const selectedItem = selectedIndex >= 0 ? modalPool[selectedIndex] : null;

  const handlePrevItem = () => {
    if (modalPool.length <= 1) return;
    const prevIdx = (selectedIndex - 1 + modalPool.length) % modalPool.length;
    setSelectedId(modalPool[prevIdx].id);
  };

  const handleNextItem = () => {
    if (modalPool.length <= 1) return;
    const nextIdx = (selectedIndex + 1) % modalPool.length;
    setSelectedId(modalPool[nextIdx].id);
  };

  // CRUD Catatan
  const handleRateItem = (id, rating) => {
    setStore((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, rating } : item)),
    }));
    notify(`Rating diperbarui ke ${rating.toFixed(1)}/5.0`);
  };

  const handleSaveItem = (payload, isEditing) => {
    setStore((prev) => {
      if (isEditing) {
        return {
          ...prev,
          items: prev.items.map((item) => (item.id === payload.id ? payload : item)),
        };
      }
      return {
        ...prev,
        items: [payload, ...prev.items],
      };
    });
    setIsFormOpen(false);
    setEditingItem(null);
    setSelectedId(payload.id);
    notify(isEditing ? 'Catatan berhasil diperbarui.' : 'Catatan baru ditambahkan ke rak.');
  };

  const handleDeleteItem = (id) => {
    const target = store.items.find((i) => i.id === id);
    if (!target) return;
    const confirmed = window.confirm(`Hapus "${target.title}" dari koleksi?`);
    if (!confirmed) return;

    setStore((prev) => {
      const nextItems = prev.items.filter((i) => i.id !== id);
      const nextTopFive = prev.topFive.filter((slot) => slot.itemId !== id);
      return { items: nextItems, topFive: nextTopFive };
    });
    setSelectedId(null);
    notify(`"${target.title}" dihapus dari rak.`);
  };

  // Operasi Top 5
  const handleReorderTopFive = (fromIdx, toIdx) => {
    if (toIdx < 0 || toIdx >= store.topFive.length || fromIdx === toIdx) return;
    setStore((prev) => {
      const next = [...prev.topFive];
      const [moved] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, moved);
      return { ...prev, topFive: next };
    });
  };

  const handleUpdateTopFiveNote = (idx, note) => {
    setStore((prev) => ({
      ...prev,
      topFive: prev.topFive.map((slot, i) => (i === idx ? { ...slot, note } : slot)),
    }));
  };

  const handleSwapTopFiveSlot = (idx, newItemId) => {
    setStore((prev) => ({
      ...prev,
      topFive: prev.topFive.map((slot, i) =>
        i === idx ? { ...slot, itemId: newItemId } : slot
      ),
    }));
    notify('Pilihan slot Top 5 diperbarui.');
  };

  const handleResetFilters = () => {
    setMedium('all');
    setGenre('all');
    setQuery('');
    setSortBy('latest');
  };

  const handleResetDemoData = () => {
    const confirmed = window.confirm(
      'Kembalikan seluruh koleksi & urutan Top 5 ke data bawaan awal?'
    );
    if (!confirmed) return;
    clearState(SITE_CONFIG.storageKey);
    setStore(DEFAULT_STATE);
    setSelectedId(null);
    notify('Data dikembalikan ke arsip bawaan.');
  };

  return (
    <div className="app-shell">
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        totalItems={store.items.length}
        onOpenAdd={() => {
          setEditingItem(null);
          setIsFormOpen(true);
        }}
      />

      <main className="container main-content">
        {activeTab === 'shelf' && (
          <>
            <SpotlightHero
              item={spotlightItem}
              items={store.items}
              onOpenItem={setSelectedId}
            />

            <FilterBar
              medium={medium}
              onMediumChange={setMedium}
              genre={genre}
              onGenreChange={setGenre}
              availableGenres={availableGenres}
              query={query}
              onQueryChange={setQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              resultCount={filteredItems.length}
              totalCount={store.items.length}
            />

            {viewMode === 'shelf' ? (
              <ShelfGrid
                items={filteredItems}
                onOpenItem={setSelectedId}
                onResetFilters={handleResetFilters}
              />
            ) : (
              <IndexTable
                items={filteredItems}
                onOpenItem={setSelectedId}
                onResetFilters={handleResetFilters}
              />
            )}
          </>
        )}

        {activeTab === 'top5' && (
          <TopFiveBoard
            items={store.items}
            topFive={store.topFive}
            onReorder={handleReorderTopFive}
            onUpdateNote={handleUpdateTopFiveNote}
            onSwapSlot={handleSwapTopFiveSlot}
            onOpenItem={setSelectedId}
          />
        )}

        {activeTab === 'recap' && (
          <RecapStudio items={store.items} onNotify={notify} />
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <span className="footer-brand">{SITE_CONFIG.brandName}</span>
            {' · '}
            <span>{SITE_CONFIG.footerNote}</span>
          </div>
          <div className="footer-actions">
            <span>Kurator: {SITE_CONFIG.curatorName}</span>
            <button type="button" className="link-btn" onClick={handleResetDemoData}>
              Reset Data Bawaan
            </button>
          </div>
        </div>
      </footer>

      {selectedItem && (
        <DetailModal
          item={selectedItem}
          currentIndex={selectedIndex}
          totalCount={modalPool.length}
          onClose={() => setSelectedId(null)}
          onPrev={handlePrevItem}
          onNext={handleNextItem}
          onRate={handleRateItem}
          onEdit={(item) => {
            setSelectedId(null);
            setEditingItem(item);
            setIsFormOpen(true);
          }}
          onDelete={handleDeleteItem}
        />
      )}

      {isFormOpen && (
        <ItemFormModal
          initialItem={editingItem}
          onSave={handleSaveItem}
          onClose={() => {
            setIsFormOpen(false);
            setEditingItem(null);
          }}
        />
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
