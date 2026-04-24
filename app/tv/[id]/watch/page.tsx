"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import useSWR from "swr";
import { ArrowLeft, Info, ChevronDown } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { VideoPlayer } from "@/components/video-player";
import { getSeriesById, getSeasonEpisodes, type OMDBMovieDetails } from "@/lib/omdb";
import { getTVStreamUrl } from "@/lib/videosrc";

const showFetcher = async (id: string) => {
  return getSeriesById(id);
};

const seasonFetcher = async ([id, season]: [string, number]) => {
  return getSeasonEpisodes(id, season);
};

export default function TVWatchPage() {
  const params = useParams();
  const tvId = params.id as string;

  const [selectedSeason, setSelectedSeason] = useState(1);
  const [selectedEpisode, setSelectedEpisode] = useState(1);
  const [seasonDropdownOpen, setSeasonDropdownOpen] = useState(false);

  const { data: show } = useSWR<OMDBMovieDetails>(tvId, showFetcher);
  const { data: seasonData } = useSWR(
    show ? [tvId, selectedSeason] : null,
    seasonFetcher
  );

  useEffect(() => {
    setSelectedEpisode(1);
  }, [selectedSeason]);

  const streamUrl = getTVStreamUrl(tvId, selectedSeason, selectedEpisode);
  const totalSeasons = show?.totalSeasons ? parseInt(show.totalSeasons) : 1;
  const episodes = seasonData?.Episodes || [];
  const currentEpisode = episodes.find(
    (e) => parseInt(e.Episode) === selectedEpisode
  );

  if (!show) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-secondary rounded w-48 mb-6" />
              <div className="aspect-video bg-secondary rounded-lg" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {/* Back Link */}
          <Link
            href={`/tv/${tvId}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to details
          </Link>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            {show.Title}
          </h1>
          <p className="text-muted-foreground mb-6">
            Season {selectedSeason} - Episode {selectedEpisode}
            {currentEpisode && `: ${currentEpisode.Title}`}
          </p>

          {/* Video Player */}
          <VideoPlayer url={streamUrl} title={show.Title} />

          {/* Season & Episode Selector */}
          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            {/* Season Selector */}
            <div className="relative">
              <button
                onClick={() => setSeasonDropdownOpen(!seasonDropdownOpen)}
                className="w-full sm:w-48 flex items-center justify-between px-4 py-3 bg-card border border-border rounded-lg text-foreground hover:bg-secondary transition-colors"
              >
                <span>Season {selectedSeason}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    seasonDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {seasonDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setSeasonDropdownOpen(false)}
                  />
                  <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-xl z-50 max-h-64 overflow-y-auto">
                    {Array.from({ length: totalSeasons }, (_, i) => i + 1).map(
                      (season) => (
                        <button
                          key={season}
                          onClick={() => {
                            setSelectedSeason(season);
                            setSeasonDropdownOpen(false);
                          }}
                          className={`w-full px-4 py-2.5 text-left text-sm hover:bg-secondary transition-colors ${
                            season === selectedSeason
                              ? "text-primary bg-secondary"
                              : "text-foreground"
                          }`}
                        >
                          Season {season}
                        </button>
                      )
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Episodes Grid */}
          <div className="mt-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Episodes
            </h2>
            {episodes.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {episodes.map((episode) => (
                  <button
                    key={episode.imdbID}
                    onClick={() => setSelectedEpisode(parseInt(episode.Episode))}
                    className={`p-3 rounded-lg border text-left transition-colors ${
                      parseInt(episode.Episode) === selectedEpisode
                        ? "bg-primary border-primary text-primary-foreground"
                        : "bg-card border-border text-foreground hover:bg-secondary"
                    }`}
                  >
                    <div className="text-xs text-inherit opacity-70">
                      Episode
                    </div>
                    <div className="text-lg font-bold">{episode.Episode}</div>
                    <div className="text-xs line-clamp-1 mt-1 opacity-80">
                      {episode.Title}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {Array.from({ length: 10 }, (_, i) => i + 1).map((ep) => (
                  <button
                    key={ep}
                    onClick={() => setSelectedEpisode(ep)}
                    className={`p-3 rounded-lg border text-left transition-colors ${
                      ep === selectedEpisode
                        ? "bg-primary border-primary text-primary-foreground"
                        : "bg-card border-border text-foreground hover:bg-secondary"
                    }`}
                  >
                    <div className="text-xs text-inherit opacity-70">
                      Episode
                    </div>
                    <div className="text-lg font-bold">{ep}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Episode Info */}
          {currentEpisode && (
            <div className="mt-6 p-4 bg-card rounded-lg border border-border">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-medium text-foreground">
                    Episode {currentEpisode.Episode}: {currentEpisode.Title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Released: {currentEpisode.Released}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
