import React from 'react';
export default function SortSelect({ value, onChange }) {
  return (
    <select id="sortSelect" value={value} onChange={(e) => onChange(e.target.value)} aria-label="Sort movies">
      <option value="">Sort By</option>
      <option value="release_asc">Release Date (Asc)</option>
      <option value="release_desc">Release Date (Desc)</option>
      <option value="rating_asc">Rating (Asc)</option>
      <option value="rating_desc">Rating (Desc)</option>
    </select>
  );
}
