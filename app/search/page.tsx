import { Suspense } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MovieCard } from "@/components/movie-card";
import { searchAll } from "@/lib/omdb";
import { Search as SearchIcon } from "lucide-react";

interface Props {
  searchParams: Promise<{ q?: string }>;
}

async function SearchResults({ query }: { query: string }) {
  if (!query) {
    return (
      <div className="text-center py-16">
        <SearchIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-foreground">
          Search for movies and TV shows
        </h2>
        <p className="text-muted-foreground mt-2">
          Enter a title to start searching
        </p>
      </div>
    );
  }

  let results;
  try {
    results = await searchAll(query);
  } catch {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">
          Failed to load search results. Please try again.
        </p>
      </div>
    );
  }

  if (results.Response === "False" || !results.Search) {
    return (
      <div className="text-center py-16">
        <SearchIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-foreground">
          No results found
        </h2>
        <p className="text-muted-foreground mt-2">
          No movies or TV shows found for &quot;{query}&quot;
        </p>
      </div>
    );
  }

  const filteredResults = results.Search.filter(
    (item) => item.Type === "movie" || item.Type === "series"
  );

  return (
    <>
      <p className="text-muted-foreground mb-6">
        Found {filteredResults.length} results for &quot;{query}&quot;
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {filteredResults.map((item) => (
          <MovieCard key={item.imdbID} movie={item} showType />
        ))}
      </div>
    </>
  );
}

export default async function SearchPage({ searchParams }: Props) {
  const { q: query = "" } = await searchParams;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Search</h1>

          <Suspense
            fallback={
              <div className="py-16">
                <div className="animate-pulse flex flex-col items-center">
                  <div className="w-16 h-16 bg-secondary rounded-full mb-4" />
                  <div className="h-6 bg-secondary rounded w-48" />
                </div>
              </div>
            }
          >
            <SearchResults query={query} />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}
