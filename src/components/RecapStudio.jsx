import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  RECAP_RATIOS,
  RECAP_THEMES,
  SITE_CONFIG,
} from '../config/siteConfig';
import { formatMonthLabel, getMonthKey } from '../utils/formatters';
import { buildSocialCaption, renderRecapCard } from '../utils/recapCanvas';
import { CopyIcon, DownloadIcon } from './Icons';

export function RecapStudio({ items, onNotify }) {
  const canvasRef = useRef(null);

  const monthOptions = useMemo(() => {
    const keys = new Set();
    items.forEach((item) => {
      const k = getMonthKey(item.dateLogged);
      if (k) keys.add(k);
    });
    return [...keys].sort((a, b) => b.localeCompare(a));
  }, [items]);

  const [monthKey, setMonthKey] = useState(monthOptions[0] || 'all');
  const [themeId, setThemeId] = useState(RECAP_THEMES[0].id);
  const [ratioId, setRatioId] = useState(RECAP_RATIOS[0].id);
  const [headline, setHeadline] = useState('Jejak Bulan Ini');
  const [curatorHandle, setCuratorHandle] = useState(SITE_CONFIG.curatorHandle);

  const filteredItems = useMemo(() => {
    if (monthKey === 'all') return items;
    return items.filter((item) => getMonthKey(item.dateLogged) === monthKey);
  }, [items, monthKey]);

  const activeTheme = RECAP_THEMES.find((t) => t.id === themeId) || RECAP_THEMES[0];
  const activeRatio = RECAP_RATIOS.find((r) => r.id === ratioId) || RECAP_RATIOS[0];

  // Render ulang canvas setiap kali konfigurasi berubah (tunggu font Google selesai termuat)
  useEffect(() => {
    let active = true;
    const draw = () => {
      if (!active || !canvasRef.current) return;
      renderRecapCard(canvasRef.current, {
        items: filteredItems,
        monthKey,
        theme: activeTheme,
        ratio: activeRatio,
        headline,
        curatorHandle,
        brandName: SITE_CONFIG.brandName,
      });
    };

    draw();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(draw);
    }

    return () => {
      active = false;
    };
  }, [filteredItems, monthKey, activeTheme, activeRatio, headline, curatorHandle]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `digital-shelf-recap-${monthKey === 'all' ? '2026' : monthKey}-${ratioId}.png`;
    a.click();
    onNotify('Kartu recap PNG berhasil diunduh.');
  };

  const handleCopyCaption = async () => {
    const caption = buildSocialCaption(
      filteredItems,
      monthKey,
      SITE_CONFIG.brandName,
      curatorHandle
    );
    try {
      await navigator.clipboard.writeText(caption);
      onNotify('Caption media sosial disalin ke clipboard.');
    } catch {
      onNotify('Gagal menyalin otomatis. Izinkan akses clipboard di browser.');
    }
  };

  return (
    <section aria-label="Studio generator kartu recap bulanan">
      <header className="section-head">
        <div>
          <span className="eyebrow">Edisi Sosial · Ekspor PNG</span>
          <h2>Recap Bulanan</h2>
        </div>
        <p>
          Pilih periode, palet tema editorial, dan rasio layar. Kartu dirender langsung di
          browser sehingga siap dibagikan ke Feed maupun Story.
        </p>
      </header>

      <div className="recap-layout">
        <div className="recap-panel">
          <div className="recap-control-group">
            <label htmlFor="rc-month">Periode Catatan</label>
            <select
              id="rc-month"
              value={monthKey}
              onChange={(e) => setMonthKey(e.target.value)}
            >
              <option value="all">Sepanjang 2026 ({items.length} arsip)</option>
              {monthOptions.map((key) => (
                <option key={key} value={key}>
                  {formatMonthLabel(key)}
                </option>
              ))}
            </select>
          </div>

          <div className="recap-control-group">
            <label htmlFor="rc-head">Judul Kartu</label>
            <input
              id="rc-head"
              type="text"
              maxLength={36}
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
            />
          </div>

          <div className="recap-control-group">
            <label htmlFor="rc-handle">Handle / Nama Kurator</label>
            <input
              id="rc-handle"
              type="text"
              maxLength={30}
              value={curatorHandle}
              onChange={(e) => setCuratorHandle(e.target.value)}
            />
          </div>

          <div className="recap-control-group">
            <label>Tema Editorial</label>
            <div className="theme-grid">
              {RECAP_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  className={`theme-btn ${themeId === theme.id ? 'is-active' : ''}`}
                  onClick={() => setThemeId(theme.id)}
                >
                  <span
                    className="theme-swatch"
                    style={{
                      background: `linear-gradient(135deg, ${theme.bg} 55%, ${theme.filmAccent} 55%)`,
                    }}
                  />
                  <span>{theme.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="recap-control-group">
            <label>Rasio Ekspor</label>
            <div className="ratio-row">
              {RECAP_RATIOS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className={`ratio-btn ${ratioId === r.id ? 'is-active' : ''}`}
                  onClick={() => setRatioId(r.id)}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="recap-actions">
            <button type="button" className="btn btn-primary" onClick={handleDownload}>
              <DownloadIcon width={15} height={15} />
              <span>Unduh PNG ({activeRatio.width}×{activeRatio.height})</span>
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleCopyCaption}>
              <CopyIcon width={15} height={15} />
              <span>Salin Caption Media Sosial</span>
            </button>
          </div>
        </div>

        <div className="recap-preview-stage">
          <canvas
            ref={canvasRef}
            className={`recap-canvas ${ratioId === 'story' ? 'is-story' : ''}`}
            aria-label="Pratinjau kartu recap bulanan"
          />
          <span className="recap-preview-caption">
            Pratinjau langsung · {filteredItems.length} catatan terpilih · {activeRatio.label}
          </span>
        </div>
      </div>
    </section>
  );
}
