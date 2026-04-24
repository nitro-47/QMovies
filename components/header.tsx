'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'
import { Search, Menu, X, ChevronDown } from 'lucide-react'

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [browseOpen, setBrowseOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [searchOpen])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'glass border-b border-border/30' : 'bg-gradient-to-b from-background/90 to-transparent'
    }`}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="text-2xl font-semibold tracking-tight text-foreground">
              QMovies (Beta)
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className="px-5 py-2.5 text-[15px] font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              Home
            </Link>

            {/* Browse Dropdown */}
            <div className="relative">
              <button
                onClick={() => setBrowseOpen(!browseOpen)}
                className="flex items-center gap-1.5 px-5 py-2.5 text-[15px] font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                Browse
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${browseOpen ? 'rotate-180' : ''}`} />
              </button>
              {browseOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setBrowseOpen(false)} />
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-44 glass border border-border/50 rounded-2xl shadow-2xl z-50 py-2 overflow-hidden">
                    <Link
                      href="/movies"
                      onClick={() => setBrowseOpen(false)}
                      className="flex items-center px-5 py-3 text-[15px] text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-200"
                    >
                      Movies
                    </Link>
                    <Link
                      href="/tv"
                      onClick={() => setBrowseOpen(false)}
                      className="flex items-center px-5 py-3 text-[15px] text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-200"
                    >
                      TV Shows
                    </Link>
                  </div>
                </>
              )}
            </div>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              {searchOpen ? (
                <form onSubmit={handleSearch} className="flex items-center">
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="w-52 sm:w-72 px-5 py-2.5 glass border border-border/50 rounded-full text-[15px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-muted-foreground/50 transition-all duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false)
                      setSearchQuery('')
                    }}
                    className="ml-3 p-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2.5 text-muted-foreground hover:text-foreground transition-colors duration-300 rounded-full hover:bg-accent/50"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 text-muted-foreground hover:text-foreground transition-colors duration-300 rounded-full hover:bg-accent/50"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-6 border-t border-border/30">
            <nav className="flex flex-col gap-1">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3.5 text-[17px] font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 rounded-xl hover:bg-accent/50"
              >
                Home
              </Link>
              <Link
                href="/movies"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3.5 text-[17px] font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 rounded-xl hover:bg-accent/50"
              >
                Movies
              </Link>
              <Link
                href="/tv"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3.5 text-[17px] font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 rounded-xl hover:bg-accent/50"
              >
                TV Shows
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
