const OMDB_API_KEY =
  process.env.OMDB_API_KEY || process.env.NEXT_PUBLIC_OMDB_API_KEY || "";
const OMDB_BASE_URL = "https://www.omdbapi.com";

export interface OMDBMovie {
  Title: string;
  Year: string;
  imdbID: string;
  Type: "movie" | "series" | "episode";
  Poster: string;
}

export interface OMDBMovieDetails {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: { Source: string; Value: string }[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: "movie" | "series" | "episode";
  DVD?: string;
  BoxOffice?: string;
  Production?: string;
  Website?: string;
  totalSeasons?: string;
  Response: string;
  Error?: string;
}

export interface OMDBSearchResponse {
  Search?: OMDBMovie[];
  totalResults?: string;
  Response: string;
  Error?: string;
}

async function fetchOMDB<T>(params: Record<string, string>): Promise<T> {
  // In the browser we call our server proxy so the API key stays secret.
  const isBrowser = typeof window !== "undefined";

  const searchParams = new URLSearchParams({
    ...params,
  });

  const url = isBrowser
    ? `/api/omdb?${searchParams.toString()}`
    : `${OMDB_BASE_URL}/?${new URLSearchParams({
        apikey: OMDB_API_KEY,
        ...params,
      }).toString()}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to fetch from OMDB");
  }
  return res.json();
}

export async function searchMovies(
  query: string,
  page: number = 1
): Promise<OMDBSearchResponse> {
  return fetchOMDB<OMDBSearchResponse>({
    s: query,
    type: "movie",
    page: page.toString(),
  });
}

export async function searchSeries(
  query: string,
  page: number = 1
): Promise<OMDBSearchResponse> {
  return fetchOMDB<OMDBSearchResponse>({
    s: query,
    type: "series",
    page: page.toString(),
  });
}

export async function searchAll(
  query: string,
  page: number = 1
): Promise<OMDBSearchResponse> {
  return fetchOMDB<OMDBSearchResponse>({
    s: query,
    page: page.toString(),
  });
}

export async function getMovieById(
  imdbId: string
): Promise<OMDBMovieDetails> {
  return fetchOMDB<OMDBMovieDetails>({
    i: imdbId,
    plot: "full",
  });
}

export async function getMovieByTitle(
  title: string,
  year?: string
): Promise<OMDBMovieDetails> {
  const params: Record<string, string> = { t: title, plot: "full" };
  if (year) params.y = year;
  return fetchOMDB<OMDBMovieDetails>(params);
}

export async function getSeriesById(
  imdbId: string
): Promise<OMDBMovieDetails> {
  return fetchOMDB<OMDBMovieDetails>({
    i: imdbId,
    plot: "full",
  });
}

export async function getSeasonEpisodes(
  imdbId: string,
  season: number
): Promise<{
  Title: string;
  Season: string;
  totalSeasons: string;
  Episodes: {
    Title: string;
    Released: string;
    Episode: string;
    imdbRating: string;
    imdbID: string;
  }[];
  Response: string;
}> {
  return fetchOMDB({
    i: imdbId,
    Season: season.toString(),
  });
}

// Helper to get a valid poster URL
export function getPosterUrl(poster: string, size: "small" | "large" = "large"): string {
  if (!poster || poster === "N/A") {
    return "/placeholder-poster.jpg";
  }
  // OMDB posters can be resized by replacing SX300 with other sizes
  if (size === "small") {
    return poster.replace("SX300", "SX200");
  }
  return poster.replace("SX300", "SX500");
}

// Curated list of popular movies for homepage (since OMDB doesn't have trending)
export const FEATURED_MOVIES = [
  "tt1375666", // Inception
  "tt0816692", // Interstellar
  "tt0468569", // The Dark Knight
  "tt0133093", // The Matrix
  "tt0111161", // The Shawshank Redemption
  "tt0137523", // Fight Club
  "tt0109830", // Forrest Gump
  "tt0120737", // The Lord of the Rings
  "tt0167260", // The Lord of the Rings: Return of the King
  "tt0080684", // The Empire Strikes Back
];

export const FEATURED_SERIES = [
  "tt0944947", // Game of Thrones
  "tt0903747", // Breaking Bad
  "tt5180504", // The Witcher
  "tt4574334", // Stranger Things
  "tt0108778", // Friends
  "tt0455275", // Prison Break
  "tt2442560", // Peaky Blinders
  "tt0413573", // Grey's Anatomy
  "tt7366338", // Chernobyl
  "tt0386676", // The Office
];

export const ACTION_MOVIES = [
  "tt0468569", // The Dark Knight
  "tt1375666", // Inception
  "tt0133093", // The Matrix
  "tt0372784", // Batman Begins
  "tt0167260", // LOTR: Return of the King
  "tt0120737", // LOTR: Fellowship
  "tt0167261", // LOTR: Two Towers
  "tt0076759", // Star Wars
  "tt2015381", // Guardians of the Galaxy
  "tt0848228", // The Avengers
];

export const THRILLER_MOVIES = [
  "tt0111161", // The Shawshank Redemption
  "tt0137523", // Fight Club
  "tt0114369", // Se7en
  "tt0110912", // Pulp Fiction
  "tt0102926", // The Silence of the Lambs
  "tt0108052", // Schindler's List
  "tt0482571", // The Prestige
  "tt1853728", // Django Unchained
  "tt0209144", // Memento
  "tt0993846", // The Wolf of Wall Street
];

export const COMEDY_MOVIES = [
  "tt0109830", // Forrest Gump
  "tt0211915", // Amélie
  "tt0382932", // Ratatouille
  "tt1049413", // Up
  "tt2380307", // Coco
  "tt0435761", // Toy Story 3
  "tt0119217", // Good Will Hunting
  "tt0268978", // A Beautiful Mind
  "tt0120689", // The Green Mile
  "tt0114709", // Toy Story
];

export const SCI_FI_MOVIES = [
  "tt0816692", // Interstellar
  "tt0133093", // The Matrix
  "tt0088763", // Back to the Future
  "tt0083658", // Blade Runner
  "tt0076759", // Star Wars
  "tt0080684", // The Empire Strikes Back
  "tt0482571", // The Prestige
  "tt0118715", // The Big Lebowski
  "tt0120338", // Titanic
  "tt0407887", // The Departed
];
