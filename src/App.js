import React, { useEffect, useState } from 'react';
import './App.css';

import Header from './components/Header';
import SearchBar from './components/SearchBar';
import SortSelect from './components/SortSelect';
import MovieGrid from './components/MovieGrid';
import Pagination from './components/Pagination';

import { fetchPopular, searchMovies, discoverMovies } from './api/tmdb';

export default function App() {
  // Controls which fetch mode to use 'popular' | 'search' | 'discover'
  const [mode, setMode] = useState('popular'); 
  // user input
  const [query, setQuery] = useState('');
  // for the sorting dropdown
  const [sortKey, setSortKey] = useState('');
  // current page and data
  const [page, setPage] = useState(1);
  // total pages
  const [totalPages, setTotalPages] = useState(1);
  // movies diaplayed
  const [movies, setMovies] = useState([]);
  
  // people said to include this
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Whenever query or sortKey changes, decide which API to call next
  useEffect(() => {
    if (query.trim()) setMode('search');
    else if (sortKey) setMode('discover');
    else setMode('popular');
  }, [query, sortKey]);

  // load data when something changes
  useEffect(() => {
    async function load() {
      setLoading(true);
      setMessage('Loading…');
      try {
        let data;
        if (mode === 'search') {
          if (!query.trim()) {
            setMovies([]); setTotalPages(1); setMessage('Type to search for movies…'); return;
          }
          data = await searchMovies(query, page);
        } else if (mode === 'discover') {
          data = await discoverMovies(sortKey, page);
        } else {
          data = await fetchPopular(page);
        }
        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
        setMessage('');
      } catch (e) {
        console.error(e);
        setMessage('Something went wrong fetching movies. Please try again.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [mode, query, sortKey, page]);



  return (
    <div>
      <Header />
      <div className="search-container">
        <SearchBar query={query} onChange={(val) => { setQuery(val); setPage(1); }} />
        <SortSelect value={sortKey} onChange={(val) => { setSortKey(val); setPage(1); }} />
      </div>
      <div className="message" aria-live="polite">{loading ? 'Loading…' : message}</div>
      <MovieGrid movies={movies} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPrev={() => setPage(p => Math.max(1, p - 1))}
        onNext={() => setPage(p => Math.min(totalPages, p + 1))}
      />
    </div>
  );
}
