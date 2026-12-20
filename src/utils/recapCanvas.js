/**
 * Engine HTML5 Canvas murni untuk menggambar kartu Recap Bulanan
 * siap unduh sebagai PNG (4:5 Feed Instagram atau 9:16 Story).
 *
 * Menggunakan sampul geometris editorial langsung di canvas sehingga
 * ekspor PNG dijamin bebas error CORS (tainted canvas).
 */

import { formatMonthLabel, formatRating, calculateAverageRating } from './formatters';

function wrapText(ctx, text, maxWidth, maxLines = 2) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  // Tambahkan ellipsis bila teks dipotong
  const joinedCount = lines.join(' ').split(/\s+/).filter(Boolean).length;
  if (joinedCount < words.length && lines.length > 0) {
    let last = lines[lines.length - 1];
    while (last.length > 2 && ctx.measureText(`${last}…`).width > maxWidth) {
      last = last.slice(0, -1).trim();
    }
    lines[lines.length - 1] = `${last}…`;
  }
  return lines;
}

/**
 * Menggambar tekstur grain kertas halus supaya hasil PNG terasa cetak.
 */
function drawPaperGrain(ctx, width, height, isDark) {
  ctx.save();
  ctx.globalAlpha = isDark ? 0.045 : 0.038;
  const step = 4;
  for (let y = 0; y < height; y += step * 2) {
    for (let x = 0; x < width; x += step * 3) {
      const seed = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      const frac = seed - Math.floor(seed);
      if (frac > 0.55) {
        ctx.fillStyle = frac > 0.8 ? (isDark ? '#FFFFFF' : '#000000') : '#8A7E6E';
        ctx.fillRect(x + frac * 4, y, 2, 2);
      }
    }
  }
  ctx.restore();
}

/**
 * Menggambar mini artwork editorial sesuai palet & pola tiap item.
 */
function drawMiniArtwork(ctx, item, x, y, w, h) {
  const [bg = '#243B55', accent = '#D6B898', ink = '#F7F2E8'] = item.palette || [];
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, h);

  if (item.pattern === 'sun') {
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y + h * 0.44, Math.min(w, h) * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 8, y + 8, w - 16, h - 16);
  } else if (item.pattern === 'split') {
    ctx.fillStyle = accent;
    ctx.fillRect(x, y + h * 0.56, w, h * 0.44);
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.22;
    ctx.beginPath();
    ctx.arc(x + w * 0.78, y + h * 0.28, w * 0.22, 0, Math.PI * 2);
    ctx.fill();
  } else if (item.pattern === 'stripe') {
    ctx.fillStyle = accent;
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(x, y + h * (0.18 + i * 0.14), w, 6);
    }
  } else if (item.pattern === 'frame') {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 12, y + 12, w - 24, h - 24);
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.2;
    ctx.fillRect(x + 20, y + 20, w - 40, h * 0.4);
  } else {
    ctx.fillStyle = accent;
    ctx.fillRect(x + 10, y + 10, w * 0.32, 6);
    ctx.globalAlpha = 0.2;
    ctx.fillRect(x, y + h * 0.65, w, h * 0.35);
  }

  ctx.globalAlpha = 1;
  ctx.fillStyle = ink;
  ctx.font = `italic 600 ${Math.round(Math.min(w, h) * 0.28)}px Fraunces, Georgia, serif`;
  ctx.textBaseline = 'bottom';
  const monogram = (item.title || '?').slice(0, 1).toUpperCase();
  ctx.fillText(monogram, x + 12, y + h - 8);
  ctx.restore();
}

/**
 * Menggambar indikator rating titik/stempel editorial.
 */
function drawRatingPips(ctx, rating, x, y, color, emptyColor, size = 10, gap = 6) {
  for (let i = 1; i <= 5; i++) {
    const cx = x + (i - 1) * (size * 2 + gap) + size;
    const cy = y;
    ctx.beginPath();
    ctx.arc(cx, cy, size, 0, Math.PI * 2);
    if (rating >= i) {
      ctx.fillStyle = color;
      ctx.fill();
    } else if (rating >= i - 0.5) {
      ctx.fillStyle = emptyColor;
      ctx.fill();
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, size, Math.PI * 0.5, Math.PI * 1.5);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    } else {
      ctx.fillStyle = emptyColor;
      ctx.fill();
    }
  }
}

export function renderRecapCard(canvas, options) {
  const {
    items,
    monthKey,
    theme,
    ratio,
    headline,
    curatorHandle,
    brandName,
  } = options;

  const width = ratio.width;
  const height = ratio.height;
  const isStory = ratio.id === 'story';
  const isDark = theme.id !== 'paper';

  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // 1. Background + tekstur kertas
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, width, height);
  drawPaperGrain(ctx, width, height, isDark);

  const pad = isStory ? 84 : 76;
  const innerW = width - pad * 2;

  // Garis bingkai majalah luar
  ctx.strokeStyle = theme.rule;
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, width - 72, height - 72);

  // 2. Baris masthead atas
  let y = isStory ? 116 : 96;
  ctx.fillStyle = theme.muted;
  ctx.font = '500 22px "IBM Plex Mono", monospace';
  ctx.textBaseline = 'top';
  ctx.fillText(brandName.toUpperCase(), pad, y);

  const monthText = formatMonthLabel(monthKey).toUpperCase();
  const monthW = ctx.measureText(monthText).width;
  ctx.fillText(monthText, width - pad - monthW, y);

  y += 46;
  ctx.strokeStyle = theme.ink;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(pad, y);
  ctx.lineTo(width - pad, y);
  ctx.stroke();

  // 3. Headline editorial besar
  y += isStory ? 44 : 34;
  ctx.fillStyle = theme.ink;
  const headSize = isStory ? 84 : 74;
  ctx.font = `italic 600 ${headSize}px Fraunces, Georgia, serif`;
  const headLines = wrapText(ctx, headline || 'Jejak Bulan Ini', innerW, 2);
  headLines.forEach((line) => {
    ctx.fillText(line, pad, y);
    y += headSize * 1.06;
  });

  // 4. Statistik ringkas 3 kolom
  const films = items.filter((i) => i.type === 'film');
  const albums = items.filter((i) => i.type === 'music');
  const avgRating = calculateAverageRating(items);

  y += isStory ? 34 : 24;
  ctx.fillStyle = theme.surface;
  ctx.fillRect(pad, y, innerW, isStory ? 136 : 120);
  ctx.strokeStyle = theme.rule;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(pad, y, innerW, isStory ? 136 : 120);

  const stats = [
    { label: 'FILM DITONTON', value: String(films.length).padStart(2, '0'), color: theme.filmAccent },
    { label: 'ALBUM DIPUTAR', value: String(albums.length).padStart(2, '0'), color: theme.musicAccent },
    { label: 'RATA-RATA RATING', value: avgRating, color: theme.ink },
  ];
  const colW = innerW / 3;
  stats.forEach((st, idx) => {
    const cx = pad + idx * colW;
    if (idx > 0) {
      ctx.strokeStyle = theme.rule;
      ctx.beginPath();
      ctx.moveTo(cx, y + 22);
      ctx.lineTo(cx, y + (isStory ? 114 : 98));
      ctx.stroke();
    }
    ctx.fillStyle = st.color;
    ctx.font = `600 ${isStory ? 54 : 48}px Fraunces, Georgia, serif`;
    ctx.fillText(st.value, cx + 28, y + (isStory ? 22 : 18));

    ctx.fillStyle = theme.muted;
    ctx.font = '500 16px "IBM Plex Mono", monospace';
    ctx.fillText(st.label, cx + 28, y + (isStory ? 92 : 80));
  });

  y += (isStory ? 136 : 120) + (isStory ? 54 : 40);

  // 5. Daftar Highlight Teratas
  const highlights = [...items]
    .sort((a, b) => b.rating - a.rating || (b.dateLogged || '').localeCompare(a.dateLogged || ''))
    .slice(0, isStory ? 5 : 4);

  ctx.fillStyle = theme.muted;
  ctx.font = '500 19px "IBM Plex Mono", monospace';
  ctx.fillText('CATATAN TERATAS', pad, y);
  y += 38;

  if (!highlights.length) {
    ctx.fillStyle = theme.muted;
    ctx.font = 'italic 34px Fraunces, Georgia, serif';
    ctx.fillText('Belum ada catatan pada periode ini.', pad, y + 40);
  } else {
    const rowH = isStory ? 172 : 140;
    const artH = isStory ? 128 : 104;
    const artW = Math.round(artH * 0.78);

    highlights.forEach((item, idx) => {
      if (idx > 0) {
        ctx.strokeStyle = theme.rule;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(pad, y - 16);
        ctx.lineTo(width - pad, y - 16);
        ctx.stroke();
      }

      drawMiniArtwork(ctx, item, pad, y, artW, artH);

      const textX = pad + artW + 28;
      const textMaxW = width - pad - textX - 150;

      ctx.fillStyle = item.type === 'film' ? theme.filmAccent : theme.musicAccent;
      ctx.font = '600 15px "IBM Plex Mono", monospace';
      ctx.fillText(
        `${item.type === 'film' ? 'FILM' : 'ALBUM'} · ${item.year}`,
        textX,
        y + 4
      );

      ctx.fillStyle = theme.ink;
      const tSize = isStory ? 34 : 30;
      ctx.font = `600 ${tSize}px Fraunces, Georgia, serif`;
      const titleLines = wrapText(ctx, item.title, textMaxW, 1);
      ctx.fillText(titleLines[0] || item.title, textX, y + 32);

      ctx.fillStyle = theme.muted;
      ctx.font = '400 21px "Plus Jakarta Sans", sans-serif';
      const creatorLine = wrapText(ctx, item.creator, textMaxW, 1);
      ctx.fillText(creatorLine[0] || item.creator, textX, y + (isStory ? 78 : 70));

      const pipSize = isStory ? 9 : 8;
      const pipStart = width - pad - (pipSize * 2 * 5 + 5 * 4);
      drawRatingPips(
        ctx,
        item.rating,
        pipStart,
        y + (isStory ? 44 : 36),
        item.type === 'film' ? theme.filmAccent : theme.musicAccent,
        theme.rule,
        pipSize,
        5
      );
      ctx.fillStyle = theme.ink;
      ctx.font = '600 21px "IBM Plex Mono", monospace';
      const rTxt = formatRating(item.rating);
      const rW = ctx.measureText(rTxt).width;
      ctx.fillText(rTxt, width - pad - rW, y + (isStory ? 68 : 58));

      y += rowH;
    });
  }

  // 6. Kutipan penutup singkat di rasio 9:16
  if (isStory && highlights[0]?.pullQuote) {
    const qY = height - 290;
    ctx.strokeStyle = theme.rule;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad, qY - 30);
    ctx.lineTo(width - pad, qY - 30);
    ctx.stroke();

    ctx.fillStyle = theme.ink;
    ctx.font = 'italic 30px Fraunces, Georgia, serif';
    const qLines = wrapText(ctx, `“${highlights[0].pullQuote}”`, innerW, 2);
    qLines.forEach((line, i) => {
      ctx.fillText(line, pad, qY + i * 42);
    });
  }

  // 7. Footer kolofon kartu
  const footY = height - 96;
  ctx.strokeStyle = theme.rule;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, footY - 26);
  ctx.lineTo(width - pad, footY - 26);
  ctx.stroke();

  ctx.fillStyle = theme.muted;
  ctx.font = '500 20px "IBM Plex Mono", monospace';
  ctx.fillText(curatorHandle || '@digital.shelf', pad, footY);

  const rightFoot = `${items.length} ARSIP · EDISI ${new Date().getFullYear()}`;
  const rfW = ctx.measureText(rightFoot).width;
  ctx.fillText(rightFoot, width - pad - rfW, footY);
}

/**
 * Menghasilkan caption siap tempel untuk Instagram / Threads / X.
 */
export function buildSocialCaption(items, monthKey, brandName, curatorHandle) {
  const period = formatMonthLabel(monthKey);
  const films = items.filter((i) => i.type === 'film');
  const albums = items.filter((i) => i.type === 'music');
  const avg = calculateAverageRating(items);
  const top = [...items].sort((a, b) => b.rating - a.rating).slice(0, 3);

  const lines = [
    `${brandName} — Recap ${period}`,
    `Tercatat: ${films.length} film & ${albums.length} album (rata-rata ${avg}/5.0).`,
    '',
  ];

  if (top.length) {
    lines.push('Highlight pilihan:');
    top.forEach((item, idx) => {
      lines.push(
        `${idx + 1}. ${item.title} (${item.type === 'film' ? 'Film' : 'Album'}, ${item.year}) — ${formatRating(item.rating)}/5`
      );
    });
    lines.push('');
  }

  lines.push(`Disusun di ${brandName}${curatorHandle ? ` · ${curatorHandle}` : ''}`);
  return lines.join('\n');
}
