"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { getPosterUrl, type OMDBMovie, type OMDBMovieDetails } from "@/lib/omdb";

interface MovieCardProps {
  movie: OMDBMovie | OMDBMovieDetails;
  rank?: number;
  showType?: boolean;
}

export function MovieCard({ movie, rank, showType }: MovieCardProps) {
  const title = movie.Title;
  const year = movie.Year;
  const mediaType = movie.Type === "series" ? "tv" : "movie";
  const href = `/${mediaType}/${movie.imdbID}`;
  const poster = getPosterUrl(movie.Poster);
  const isDetailed = "imdbRating" in movie;
  const rating = isDetailed ? (movie as OMDBMovieDetails).imdbRating : null;

  return (
    <Link
      href={href}
      className="group relative block flex-shrink-0 w-[150px] sm:w-[180px]"
    >
      {/* Poster */}
      <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-card shadow-lg shadow-black/20 ring-1 ring-white/5">
        {/* Rank Badge */}
        {rank && (
          <div className="absolute top-3 left-3 z-10 w-8 h-8 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center ring-1 ring-white/10">
            <span className="text-sm font-semibold text-foreground">
              {rank}
            </span>
          </div>
        )}

        {/* Media Type Badge */}
        {showType && (
          <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full glass text-[11px] font-medium text-foreground/90 uppercase tracking-wide">
            {mediaType === "tv" ? "Series" : "Film"}
          </div>
        )}

        <Image
          src={poster}
          alt={title}
          fill
          className="object-cover transition-all duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 150px, 180px"
        />

        {/* Hover Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
        
        {/* Watch Now Text */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
          <span className="text-[13px] font-medium text-foreground">Watch Now</span>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 px-1">
        <h3 className="text-[15px] font-medium text-foreground line-clamp-1 tracking-tight">
          {title}
        </h3>
        <div className="flex items-center gap-3 mt-1.5 text-[13px] text-muted-foreground">
          {rating && rating !== "N/A" && (
            <span className="flex items-center gap-1 text-foreground/70">
              <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
              {rating}
            </span>
          )}
          {year && <span>{year}</span>}
        </div>
      </div>
    </Link>
  );
}
