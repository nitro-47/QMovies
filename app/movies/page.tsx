"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MovieCard } from "@/components/movie-card";
import {
  getMovieById,
  FEATURED_MOVIES,
  ACTION_MOVIES,
  THRILLER_MOVIES,
  COMEDY_MOVIES,
  SCI_FI_MOVIES,
  type OMDBMovieDetails,
} from "@/lib/omdb";

const ALL_MOVIE_IDS = [
  ...FEATURED_MOVIES,
  ...ACTION_MOVIES,
  ...THRILLER_MOVIES,
  ...COMEDY_MOVIES,
  ...SCI_FI_MOVIES,
];

// Remove duplicates
const UNIQUE_MOVIE_IDS = [...new Set(ALL_MOVIE_IDS)];

export default function MoviesPage() {
  const [movies, setMovies] = useState<OMDBMovieDetails[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovies() {
      setLoading(true);
      try {
        const moviePromises = UNIQUE_MOVIE_IDS.map((id) => getMovieById(id));
        const results = await Promise.all(moviePromises);
        setMovies(results.filter((m) => m.Response === "True"));
      } catch (error) {
        console.error("Failed to fetch movies:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchMovies();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-1 h-8 bg-primary rounded-full" />
            <h1 className="text-3xl font-bold text-foreground">Movies</h1>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {Array.from({ length: 18 }).map((_, i) => (
                <div key={i} className="flex-shrink-0">
                  <div className="aspect-[2/3] rounded-lg bg-secondary animate-pulse" />
                  <div className="mt-2">
                    <div className="h-4 bg-secondary rounded animate-pulse w-3/4" />
                    <div className="h-3 bg-secondary rounded animate-pulse w-1/2 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          ) : movies.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                No movies available. Please add your OMDB API key.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
