import React from 'react';
export default function SearchBar({ query, onChange }) {
  return (
    <input
      id="searchInput"
      type="text"
      placeholder="Search for a movie…"
      value={query}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search for a movie"
    />
  );
}
