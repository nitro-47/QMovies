import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Play, Star, Clock, Calendar, User } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MovieRow } from "@/components/movie-row";
import { getMovieById, getPosterUrl, ACTION_MOVIES } from "@/lib/omdb";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function MovieDetailPage({ params }: Props) {
  const { id } = await params;

  let movie;
  try {
    movie = await getMovieById(id);
    if (movie.Response === "False") {
      notFound();
    }
  } catch {
    notFound();
  }

  const genres = movie.Genre?.split(", ") || [];
  const cast = movie.Actors?.split(", ") || [];
  const directors = movie.Director?.split(", ") || [];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Backdrop */}
        <div className="relative h-[50vh] sm:h-[60vh]">
          <Image
            src={getPosterUrl(movie.Poster, "large")}
            alt={movie.Title}
            fill
            priority
            className="object-cover object-top blur-sm scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative -mt-48 max-w-7xl mx-auto px-4 sm:px-6 pb-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Poster */}
            <div className="flex-shrink-0 w-48 sm:w-64 mx-auto md:mx-0">
              <div className="relative aspect-[2/3] rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={getPosterUrl(movie.Poster)}
                  alt={movie.Title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 pt-4 md:pt-24">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
                {movie.Title}
              </h1>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 mt-4 text-sm">
                {movie.imdbRating && movie.imdbRating !== "N/A" && (
                  <span className="flex items-center gap-1 text-primary font-medium">
                    <Star className="w-4 h-4 fill-current" />
                    {movie.imdbRating}/10
                  </span>
                )}
                {movie.Year && (
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {movie.Year}
                  </span>
                )}
                {movie.Runtime && movie.Runtime !== "N/A" && (
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {movie.Runtime}
                  </span>
                )}
                {movie.Rated && movie.Rated !== "N/A" && (
                  <span className="px-2 py-0.5 bg-secondary text-xs font-medium rounded">
                    {movie.Rated}
                  </span>
                )}
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-2 mt-4">
                {genres.map((genre) => (
                  <span
                    key={genre}
                    className="px-3 py-1 text-xs bg-secondary text-secondary-foreground rounded-full"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 mt-6">
                <Link
                  href={`/movie/${movie.imdbID}/watch`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Watch Now
                </Link>
              </div>

              {/* Overview */}
              <div className="mt-8">
                <h2 className="text-lg font-semibold text-foreground mb-2">
                  Overview
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {movie.Plot !== "N/A"
                    ? movie.Plot
                    : "No overview available."}
                </p>
              </div>

              {/* Director */}
              {directors.length > 0 && directors[0] !== "N/A" && (
                <div className="mt-6">
                  <h2 className="text-lg font-semibold text-foreground mb-2">
                    Director
                  </h2>
                  <p className="text-muted-foreground">{movie.Director}</p>
                </div>
              )}

              {/* Cast */}
              {cast.length > 0 && cast[0] !== "N/A" && (
                <div className="mt-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4">
                    Cast
                  </h2>
                  <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
                    {cast.slice(0, 6).map((person) => (
                      <div
                        key={person}
                        className="flex-shrink-0 w-20 text-center"
                      >
                        <div className="relative w-20 h-20 rounded-full overflow-hidden bg-secondary mx-auto flex items-center justify-center">
                          <User className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <p className="mt-2 text-xs font-medium text-foreground line-clamp-2">
                          {person}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Additional Info */}
              <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                {movie.Country && movie.Country !== "N/A" && (
                  <div>
                    <span className="text-muted-foreground">Country: </span>
                    <span className="text-foreground">{movie.Country}</span>
                  </div>
                )}
                {movie.Language && movie.Language !== "N/A" && (
                  <div>
                    <span className="text-muted-foreground">Language: </span>
                    <span className="text-foreground">{movie.Language}</span>
                  </div>
                )}
                {movie.BoxOffice && movie.BoxOffice !== "N/A" && (
                  <div>
                    <span className="text-muted-foreground">Box Office: </span>
                    <span className="text-foreground">{movie.BoxOffice}</span>
                  </div>
                )}
                {movie.Awards && movie.Awards !== "N/A" && (
                  <div className="col-span-2">
                    <span className="text-muted-foreground">Awards: </span>
                    <span className="text-foreground">{movie.Awards}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Similar Movies */}
        <div className="py-8">
          <MovieRow title="You Might Also Like" movieIds={ACTION_MOVIES} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
