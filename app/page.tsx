import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { MovieRow } from "@/components/movie-row";
import {
  FEATURED_MOVIES,
  FEATURED_SERIES,
  ACTION_MOVIES,
  THRILLER_MOVIES,
  COMEDY_MOVIES,
  SCI_FI_MOVIES,
} from "@/lib/omdb";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <HeroSection movieIds={FEATURED_MOVIES} />

        {/* Content Sections */}
        <div className="space-y-8 py-8">
          <MovieRow
            title="TOP 10 Movies"
            movieIds={FEATURED_MOVIES}
            showRank
          />

          <MovieRow
            title="Popular TV Shows"
            movieIds={FEATURED_SERIES}
            showType
          />

          <MovieRow title="Action Movies" movieIds={ACTION_MOVIES} />

          <MovieRow title="Thriller Movies" movieIds={THRILLER_MOVIES} />

          <MovieRow title="Comedy & Drama" movieIds={COMEDY_MOVIES} />

          <MovieRow title="Sci-Fi Classics" movieIds={SCI_FI_MOVIES} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
