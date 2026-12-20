import React from 'react';
import { NAV_TABS, SITE_CONFIG } from '../config/siteConfig';
import { PlusIcon } from './Icons';

export function Header({ activeTab, onSelectTab, onOpenAdd, totalItems }) {
  return (
    <header className="masthead">
      <div className="container">
        <div className="masthead-top">
          <div className="masthead-meta">
            <span>{SITE_CONFIG.issueLabel}</span>
            <span className="masthead-meta-dot" />
            <span>{totalItems} Arsip</span>
          </div>

          <button
            type="button"
            className="masthead-brand"
            onClick={() => onSelectTab('shelf')}
            aria-label="Kembali ke Rak Koleksi"
          >
            <span className="masthead-brand-title">{SITE_CONFIG.brandName}</span>
            <span className="masthead-brand-sub">{SITE_CONFIG.brandTagline}</span>
          </button>

          <button type="button" className="btn btn-primary btn-sm" onClick={onOpenAdd}>
            <PlusIcon width={14} height={14} />
            <span>Tambah</span>
          </button>
        </div>

        <nav className="masthead-nav-bar" aria-label="Navigasi utama">
          {NAV_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`nav-tab ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => onSelectTab(tab.id)}
            >
              <span className="label-full">{tab.label}</span>
              <span className="label-short">{tab.shortLabel}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
