import React from 'react';
import { IMG_BASE_URL } from '../api/tmdb';

const imgUrl = (path) => path ? `${IMG_BASE_URL}${path}` : 'https://via.placeholder.com/500x750?text=No+Poster';
const formatDate = (iso) => iso || 'Unknown';

export default function MovieCard({ movie }) {
  const title = movie.title || movie.name || 'Untitled';
  const date  = formatDate(movie.release_date || movie.first_air_date);
  const rating = Number(movie.vote_average || 0).toFixed(3);

  return (
    <article className="movie-card" aria-label={title}>
      <div className="poster">
        <img src={imgUrl(movie.poster_path)} alt={`Poster for ${title}`} loading="lazy" />
      </div>
      <div className="card-body">
        <h2 className="title">{title}</h2>
        <p className="meta">Release Date: {date}</p>
        <p className="rating">Rating: {rating}</p>
      </div>
    </article>
  );
}
