"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MovieCard } from "@/components/movie-card";
import { getSeriesById, FEATURED_SERIES, type OMDBMovieDetails } from "@/lib/omdb";

export default function TVShowsPage() {
  const [shows, setShows] = useState<OMDBMovieDetails[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchShows() {
      setLoading(true);
      try {
        const showPromises = FEATURED_SERIES.map((id) => getSeriesById(id));
        const results = await Promise.all(showPromises);
        setShows(results.filter((s) => s.Response === "True"));
      } catch (error) {
        console.error("Failed to fetch TV shows:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchShows();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-1 h-8 bg-primary rounded-full" />
            <h1 className="text-3xl font-bold text-foreground">TV Shows</h1>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="flex-shrink-0">
                  <div className="aspect-[2/3] rounded-lg bg-secondary animate-pulse" />
                  <div className="mt-2">
                    <div className="h-4 bg-secondary rounded animate-pulse w-3/4" />
                    <div className="h-3 bg-secondary rounded animate-pulse w-1/2 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          ) : shows.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                No TV shows available. Please add your OMDB API key.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {shows.map((show) => (
                <MovieCard key={show.imdbID} movie={show} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
