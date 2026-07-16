export function buildVidfastUrl({ type, imdbId, season, episode }) {
  if (type === 'movie') return `https://vidfast.pro/movie/${imdbId}`;
  return `https://vidfast.pro/tv/${imdbId}/${season || 1}/${episode || 1}`;
}
