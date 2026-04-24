"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Star } from "lucide-react";
import { getMovieById, getPosterUrl, type OMDBMovieDetails } from "@/lib/omdb";

interface HeroSectionProps {
  movieIds: string[];
}

export function HeroSection({ movieIds }: HeroSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [movies, setMovies] = useState<OMDBMovieDetails[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovies() {
      setLoading(true);
      try {
        const moviePromises = movieIds.slice(0, 5).map((id) => getMovieById(id));
        const results = await Promise.all(moviePromises);
        setMovies(results.filter((m) => m.Response === "True"));
      } catch (error) {
        console.error("Failed to fetch hero movies:", error);
      } finally {
        setLoading(false);
      }
    }
    if (movieIds.length > 0) {
      fetchMovies();
    }
  }, [movieIds]);

  useEffect(() => {
    if (movies.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % movies.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [movies.length]);

  if (loading) {
    return (
      <section className="relative h-[85vh] bg-card">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
      </section>
    );
  }

  if (movies.length === 0) return null;

  const movie = movies[currentIndex];
  const mediaType = movie.Type === "series" ? "tv" : "movie";
  const href = `/${mediaType}/${movie.imdbID}`;
  const genres = movie.Genre?.split(", ").slice(0, 3) || [];

  return (
    <section className="relative h-[85vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={getPosterUrl(movie.Poster, "large")}
          alt={movie.Title}
          fill
          priority
          className="object-cover object-center scale-105"
        />
        {/* Gradient Overlays - Apple TV+ style */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-[1400px] mx-auto px-6 lg:px-10 flex items-end pb-24 lg:pb-32">
        <div className="max-w-2xl">
          {/* Genres */}
          <div className="flex items-center gap-2 mb-4">
            {genres.map((genre, i) => (
              <span key={genre} className="text-[13px] font-medium text-muted-foreground uppercase tracking-widest">
                {genre}{i < genres.length - 1 && <span className="ml-2 opacity-40">|</span>}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground tracking-tight text-balance leading-[1.1]">
            {movie.Title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 mt-5 text-[15px] text-muted-foreground">
            {movie.imdbRating && movie.imdbRating !== "N/A" && (
              <span className="flex items-center gap-1.5 text-foreground">
                <Star className="w-4 h-4 fill-current text-amber-400" />
                {movie.imdbRating}
              </span>
            )}
            {movie.Year && <span>{movie.Year}</span>}
            {movie.Runtime && movie.Runtime !== "N/A" && (
              <span>{movie.Runtime}</span>
            )}
            {movie.Rated && movie.Rated !== "N/A" && (
              <span className="px-2 py-0.5 rounded border border-muted-foreground/30 text-[13px]">
                {movie.Rated}
              </span>
            )}
          </div>

          {/* Overview */}
          <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground line-clamp-3 max-w-xl">
            {movie.Plot !== "N/A" ? movie.Plot : "No description available."}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-4 mt-8">
            <Link
              href={`${href}/watch`}
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-foreground text-background rounded-full text-[15px] font-semibold hover:bg-foreground/90 transition-all duration-300 shadow-lg shadow-white/10"
            >
              <Play className="w-5 h-5 fill-current" />
              Play
            </Link>
            <Link
              href={href}
              className="inline-flex items-center gap-2 px-8 py-4 glass border border-white/10 text-foreground rounded-full text-[15px] font-semibold hover:bg-white/10 transition-all duration-300"
            >
              More Info
            </Link>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {movies.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1 rounded-full transition-all duration-500 ${
              index === currentIndex
                ? "bg-foreground w-8"
                : "bg-foreground/30 w-1 hover:bg-foreground/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
