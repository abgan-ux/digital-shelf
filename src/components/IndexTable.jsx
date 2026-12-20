import React from 'react';
import { RatingStamp } from './RatingStamp';
import { formatDateID } from '../utils/formatters';

export function IndexTable({ items, onOpenItem, onResetFilters }) {
  if (!items.length) {
    return (
      <div className="empty-state">
        <h3>Indeks kosong</h3>
        <p>Belum ada catatan yang sesuai dengan filter saat ini.</p>
        <button type="button" className="btn btn-ghost" onClick={onResetFilters}>
          Reset Filter
        </button>
      </div>
    );
  }

  return (
    <div className="index-table-wrap">
      <table className="index-table">
        <thead>
          <tr>
            <th>Judul</th>
            <th>Kreator</th>
            <th>Medium</th>
            <th>Genre</th>
            <th>Tahun</th>
            <th>Rating</th>
            <th>Dicatat</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} onClick={() => onOpenItem(item.id)}>
              <td>
                <span className="index-title">{item.title}</span>
              </td>
              <td>{item.creator}</td>
              <td>
                <span className={`badge-medium ${item.type}`}>
                  {item.type === 'film' ? 'Film' : 'Album'}
                </span>
              </td>
              <td>{item.genre}</td>
              <td className="index-date">{item.year}</td>
              <td>
                <RatingStamp value={item.rating} type={item.type} />
              </td>
              <td className="index-date">{formatDateID(item.dateLogged, true)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
