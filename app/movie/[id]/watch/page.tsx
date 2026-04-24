import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Info } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { VideoPlayer } from "@/components/video-player";
import { MovieRow } from "@/components/movie-row";
import { getMovieById, ACTION_MOVIES } from "@/lib/omdb";
import { getMovieStreamUrl } from "@/lib/videosrc";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function MovieWatchPage({ params }: Props) {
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

  const streamUrl = getMovieStreamUrl(id);
  const genres = movie.Genre?.split(", ") || [];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {/* Back Link */}
          <Link
            href={`/movie/${movie.imdbID}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to details
          </Link>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
            {movie.Title}
          </h1>

          {/* Video Player */}
          <VideoPlayer url={streamUrl} title={movie.Title} />

          {/* Movie Info */}
          <div className="mt-6 p-4 bg-card rounded-lg border border-border">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="font-medium text-foreground">{movie.Title}</h2>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {movie.Plot !== "N/A" ? movie.Plot : "No description available."}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {genres.map((genre) => (
                    <span
                      key={genre}
                      className="px-2 py-0.5 text-xs bg-secondary text-secondary-foreground rounded"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Movies */}
        <div className="py-8">
          <MovieRow title="You might also like" movieIds={ACTION_MOVIES} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
