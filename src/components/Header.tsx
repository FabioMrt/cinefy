import Link from "next/link";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto max-w-7xl">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
              <Logo />
            </Link>
          </div>
          
          {/* Center Section - Space for future navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Espaço reservado para navegação futura */}
            {/* 
            <Link href="/movies" className="text-foreground-secondary hover:text-foreground transition-colors">
              Filmes
            </Link>
            <Link href="/actors" className="text-foreground-secondary hover:text-foreground transition-colors">
              Atores
            </Link>
            */}
          </div>
          
          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* TMDB Attribution */}
            <div className="text-foreground-secondary text-xs sm:text-sm font-medium">
              <span className="hidden sm:inline">Data by </span>
              <span className="font-semibold">The Movie DB</span>
            </div>
            
            {/* Space for future user menu/search */}
            {/*
            <button className="p-2 text-foreground-secondary hover:text-foreground transition-colors">
              <MagnifyingGlass size={20} />
            </button>
            */}
          </div>
        </div>
      </div>
    </header>
  );
}
