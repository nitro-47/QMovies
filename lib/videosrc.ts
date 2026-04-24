// Videosrc API integration for video streaming
// Using vidsrc.xyz embed player

const VIDEOSRC_BASE_URL = "https://vidsrc.xyz/embed";

export const getMovieStreamUrl = (imdbId: string) => {
  return `${VIDEOSRC_BASE_URL}/movie/${imdbId}`;
};

export const getTVStreamUrl = (
  imdbId: string,
  season: number,
  episode: number
) => {
  return `${VIDEOSRC_BASE_URL}/tv/${imdbId}/${season}/${episode}`;
};
