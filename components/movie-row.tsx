"use client";

import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MovieCard } from "./movie-card";
import { getMovieById, type OMDBMovieDetails } from "@/lib/omdb";

interface MovieRowProps {
  title: string;
  movieIds: string[];
  showRank?: boolean;
  showType?: boolean;
}

export function MovieRow({ title, movieIds, showRank, showType }: MovieRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [movies, setMovies] = useState<OMDBMovieDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    async function fetchMovies() {
      setLoading(true);
      try {
        const moviePromises = movieIds.map((id) => getMovieById(id));
        const results = await Promise.all(moviePromises);
        setMovies(results.filter((m) => m.Response === "True"));
      } catch (error) {
        console.error("Failed to fetch movies:", error);
      } finally {
        setLoading(false);
      }
    }
    if (movieIds.length > 0) {
      fetchMovies();
    }
  }, [movieIds]);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const ref = scrollRef.current;
    if (ref) {
      ref.addEventListener('scroll', checkScroll);
      return () => ref.removeEventListener('scroll', checkScroll);
    }
  }, [movies]);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -500 : 500;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  if (!loading && movies.length === 0) return null;

  return (
    <section className="relative py-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 px-6 lg:px-10">
        <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
          {title}
        </h2>

        {/* Navigation Arrows */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className={`p-2.5 rounded-full transition-all duration-300 ${
              canScrollLeft 
                ? 'glass text-foreground hover:bg-white/10' 
                : 'text-muted-foreground/30 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className={`p-2.5 rounded-full transition-all duration-300 ${
              canScrollRight 
                ? 'glass text-foreground hover:bg-white/10' 
                : 'text-muted-foreground/30 cursor-not-allowed'
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Movie Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-4 sm:gap-5 overflow-x-auto hide-scrollbar px-6 lg:px-10 pb-4"
      >
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex-shrink-0 w-[150px] sm:w-[180px]">
                <div className="aspect-[2/3] rounded-2xl bg-card animate-pulse" />
                <div className="mt-4 px-1">
                  <div className="h-4 bg-card rounded-lg animate-pulse w-3/4" />
                  <div className="h-3 bg-card rounded-lg animate-pulse w-1/2 mt-2" />
                </div>
              </div>
            ))
          : movies.map((movie, index) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                rank={showRank ? index + 1 : undefined}
                showType={showType}
              />
            ))}
      </div>
    </section>
  );
}
