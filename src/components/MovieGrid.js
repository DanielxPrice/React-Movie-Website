import React from 'react';
import MovieCard from './MovieCard';

export default function MovieGrid({ movies }) {
  if (!movies?.length) return null;
  return (
    <section className="movie-container" aria-label="Movie results">
      {/* Iterate through movies array */}
      {movies.map((m) => (
        <MovieCard key={`${m.id}-${m.release_date || m.first_air_date || ''}`} movie={m} />
      ))}
    </section>
  );
}
