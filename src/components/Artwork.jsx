import React, { useState, useEffect } from 'react';

/**
 * Menampilkan poster film (rasio 2:3) atau sleeve album (rasio 1:1).
 * - Jika item.coverUrl diisi dan valid, akan menampilkan gambar asli.
 * - Jika kosong atau gagal dimuat, otomatis menampilkan sampul editorial prosedural.
 * - Untuk item musik, tersedia piringan vinyl yang mengintip saat hover / berputar di detail.
 */
export function Artwork({ item, showVinyl = false, spinVinyl = false, compact = false }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [item.coverUrl]);

  const [bg = '#243B55', accent = '#D6B898', ink = '#F5EFE4'] = item.palette || [];
  const isMusic = item.type === 'music';
  const hasImage = Boolean(item.coverUrl && item.coverUrl.trim() && !imgFailed);

  return (
    <div className={`artwork-shell ${isMusic ? 'is-music' : 'is-film'}`}>
      {isMusic && showVinyl && (
        <div
          className={`vinyl-disc ${spinVinyl ? 'is-spinning' : ''}`}
          style={{ '--vinyl-label': accent }}
          aria-hidden="true"
        />
      )}

      <div
        className="artwork-face"
        style={{
          '--art-bg': bg,
          '--art-accent': accent,
          '--art-ink': ink,
        }}
      >
        {hasImage ? (
          <img
            src={item.coverUrl}
            alt={`Sampul ${item.title}`}
            className="artwork-img"
            onError={() => setImgFailed(true)}
            loading="lazy"
          />
        ) : (
          <div className={`artwork-procedural pattern-${item.pattern || 'minimal'}`}>
            <div className="art-decor" aria-hidden="true" />
            {!compact && (
              <div className="art-top">
                <span>{isMusic ? 'LP' : 'FILM'}</span>
                <span>{item.year}</span>
              </div>
            )}
            <div className="art-bottom">
              <div className="art-title" style={compact ? { fontSize: '0.7rem', marginBottom: 0 } : undefined}>
                {compact ? (item.title || '?').slice(0, 12) : item.title}
              </div>
              {!compact && <div className="art-creator">{item.creator}</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
