const API_KEY = "37cdd06193c39e8ab7da6c46a4fbde62"; 
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMG_BASE_URL = 'https://image.tmdb.org/t/p/w500';

function buildUrl(path, params = {}) {
  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set('api_key', API_KEY);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v);
  }
  return url.toString();
}


export function discoverSortParam(key) {
  switch (key) {
    case 'release_asc':  return 'primary_release_date.asc';
    case 'release_desc': return 'primary_release_date.desc';
    case 'rating_asc':   return 'vote_average.asc';
    case 'rating_desc':  return 'vote_average.desc';
    default:             return 'popularity.desc';
  }
}


export const CUTOFF_DATE = '2025-10-06';

export async function fetchPopular(page = 1) {
  const url = buildUrl('/movie/popular', { language: 'en-US', page });
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch popular movies');
  return res.json();
}

export async function searchMovies(query, page = 1) {
  const url = buildUrl('/search/movie', { language: 'en-US', query, page });
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to search movies');
  return res.json();
}

export async function discoverMovies(sortKey, page = 1) {
  const url = buildUrl('/discover/movie', {
    language: 'en-US',
    page,
    sort_by: discoverSortParam(sortKey),
    'primary_release_date.lte': CUTOFF_DATE
  });
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to discover movies');
  return res.json();
}
