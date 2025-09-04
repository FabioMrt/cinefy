"use client";

import { useState, useRef, useEffect } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import MovieCard from "./MovieCard";
import { cn } from "@/lib/utils";
import { formatReleaseDate, getImageUrl } from "@/lib/tmdb";

interface Movie {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  vote_average: number;
  poster_path: string | null;
}

interface MovieCarouselProps {
  movies: Movie[];
}

export default function MovieCarousel({ movies }: MovieCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const itemsPerView = {
    mobile: 2,
    tablet: 3,
    desktop: 4,
    large: 5,
  };

  const [visibleItems, setVisibleItems] = useState(itemsPerView.desktop);

  useEffect(() => {
    const updateVisibleItems = () => {
      const width = window.innerWidth;
      if (width < 640) setVisibleItems(itemsPerView.mobile);
      else if (width < 768) setVisibleItems(itemsPerView.tablet);
      else if (width < 1280) setVisibleItems(itemsPerView.desktop);
      else setVisibleItems(itemsPerView.large);
    };

    updateVisibleItems();
    window.addEventListener('resize', updateVisibleItems);
    return () => window.removeEventListener('resize', updateVisibleItems);
  }, []);

  const maxIndex = Math.max(0, movies.length - visibleItems);

  const nextSlide = () => {
    setCurrentIndex(prev => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex(prev => Math.max(prev - 1, 0));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(Math.min(index, maxIndex));
  };

  // Auto-play funcionalidade
  useEffect(() => {
    if (!isHovering && movies.length > visibleItems) {
      const interval = setInterval(() => {
        setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isHovering, maxIndex, movies.length, visibleItems]);

  if (movies.length === 0) return null;

  return (
    <div 
      className="relative group"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Carousel Container */}
      <div className="relative overflow-hidden">
        <div
          ref={carouselRef}
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / visibleItems)}%)`,
          }}
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className={cn(
                "flex-shrink-0 px-3",
                visibleItems === 2 && "w-1/2",
                visibleItems === 3 && "w-1/3", 
                visibleItems === 4 && "w-1/4",
                visibleItems === 5 && "w-1/5"
              )}
            >
              <MovieCard
                id={movie.id}
                title={movie.title}
                year={parseInt(formatReleaseDate(movie.release_date))}
                overview={movie.overview}
                rating={movie.vote_average}
                posterPath={getImageUrl(movie.poster_path, "w342", "poster") || undefined}
                className="transform transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      {movies.length > visibleItems && (
        <>
          <button
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className={cn(
              "absolute left-2 top-1/2 -translate-y-1/2 z-10",
              "w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm",
              "flex items-center justify-center text-white",
              "transition-all duration-300 hover:bg-black/80 hover:scale-110",
              "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
              "opacity-0 group-hover:opacity-100"
            )}
          >
            <CaretLeft size={20} weight="bold" />
          </button>

          <button
            onClick={nextSlide}
            disabled={currentIndex >= maxIndex}
            className={cn(
              "absolute right-2 top-1/2 -translate-y-1/2 z-10",
              "w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm",
              "flex items-center justify-center text-white",
              "transition-all duration-300 hover:bg-black/80 hover:scale-110",
              "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
              "opacity-0 group-hover:opacity-100"
            )}
          >
            <CaretRight size={20} weight="bold" />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {movies.length > visibleItems && (
        <div className="flex justify-center mt-6 gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-300",
                currentIndex === index
                  ? "bg-brand-start w-8"
                  : "bg-white/30 hover:bg-white/50"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
