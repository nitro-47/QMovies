import Link from 'next/link'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/30">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        <div className="flex flex-col items-center gap-6">
          {/* Links */}
          <nav className="flex items-center gap-8 text-[13px] text-muted-foreground">
            <Link href="/movies" className="hover:text-foreground transition-colors duration-300">
              Movies
            </Link>
            <Link href="/tv" className="hover:text-foreground transition-colors duration-300">
              TV Shows
            </Link>
            <Link href="/search" className="hover:text-foreground transition-colors duration-300">
              Search
            </Link>
          </nav>

          {/* Disclaimer */}
          <p className="text-[12px] text-muted-foreground/60 text-center max-w-lg leading-relaxed">
            QMovies (Beta) does not store any files on our server. We only link to media hosted on third-party services.
          </p>

          {/* Copyright */}
          <p className="text-[12px] text-muted-foreground/40">
            {new Date().getFullYear()} QMovies (Beta)
          </p>
        </div>
      </div>
    </footer>
  )
}
