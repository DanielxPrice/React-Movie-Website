import React from 'react';
export default function Pagination({ page, totalPages, onPrev, onNext }) {
  return (
    <footer className="pagination">
      <button className="pageBtn" onClick={onPrev} disabled={page <= 1} aria-label="Previous page">
        Previous
      </button>
      <span className="pageIndicator">Page {page}{totalPages > 1 ? ` / ${totalPages}` : ''}</span>
      <button className="pageBtn" onClick={onNext} disabled={page >= totalPages} aria-label="Next page">
        Next
      </button>
    </footer>
  );
}
