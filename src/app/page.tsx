import MovieCard from "@/components/MovieCard";
import MovieCarousel from "@/components/MovieCarousel";
import Section from "@/components/Section";
import SectionHeader from "@/components/SectionHeader";
import Skeleton from "@/components/Skeleton";
import { getLatestMovies, getPopularMovies, getTopRatedMovies, formatReleaseDate, getImageUrl } from "@/lib/tmdb";
import { Suspense } from "react";

async function LatestMoviesSection() {
  const movies = await getLatestMovies();
  
  return (
    <Section className="relative">
      <SectionHeader
        title="Lançamentos"
        subtitle="Descubra os filmes mais recentes nos cinemas"
      />
      
      <MovieCarousel 
        movies={movies.slice(0, 15)}
      />
    </Section>
  );
}

async function PopularMoviesSection() {
  const movies = await getPopularMovies();
  
  return (
    <Section>
      <SectionHeader
        title="Populares"
        subtitle="Os filmes que todo mundo está assistindo"
      />
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {movies.slice(0, 20).map((movie) => (
          <MovieCard
            key={movie.id}
            id={movie.id}
            title={movie.title}
            year={parseInt(formatReleaseDate(movie.release_date))}
            overview={movie.overview}
            rating={movie.vote_average}
            posterPath={getImageUrl(movie.poster_path, "w342", "poster") || undefined}
          />
        ))}
      </div>
    </Section>
  );
}

async function TopRatedMoviesSection() {
  const movies = await getTopRatedMovies();
  
  return (
    <Section>
      <SectionHeader
        title="Melhores Avaliados"
        subtitle="Filmes com as melhores avaliações"
      />
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {movies.slice(0, 20).map((movie) => (
          <MovieCard
            key={movie.id}
            id={movie.id}
            title={movie.title}
            year={parseInt(formatReleaseDate(movie.release_date))}
            overview={movie.overview}
            rating={movie.vote_average}
            posterPath={getImageUrl(movie.poster_path, "w342", "poster") || undefined}
          />
        ))}
      </div>
    </Section>
  );
}

function MovieGridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i} className="space-y-3">
          <Skeleton className="aspect-[2/3] w-full" variant="rounded" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
            <Skeleton className="h-4 w-16" />
          </div>
        </div>
      ))}
    </div>
  );
}

function MovieCarouselSkeleton() {
  return (
    <div className="relative">
      <div className="flex gap-6 overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex-shrink-0 w-1/5 space-y-3">
            <Skeleton className="aspect-[2/3] w-full" variant="rounded" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-2/3" />
              <Skeleton className="h-4 w-16" />
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-6 gap-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="w-2 h-2 rounded-full" />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-8 space-y-12">
        <Suspense fallback={
          <Section>
            <SectionHeader
              title="Lançamentos"
              subtitle="Carregando filmes mais recentes..."
            />
            <MovieCarouselSkeleton />
          </Section>
        }>
          <LatestMoviesSection />
        </Suspense>

        <Suspense fallback={
          <Section>
            <SectionHeader
              title="Populares"
              subtitle="Carregando filmes populares..."
            />
            <MovieGridSkeleton />
          </Section>
        }>
          <PopularMoviesSection />
        </Suspense>

        <Suspense fallback={
          <Section>
            <SectionHeader
              title="Melhores Avaliados"
              subtitle="Carregando filmes bem avaliados..."
            />
            <MovieGridSkeleton />
          </Section>
        }>
          <TopRatedMoviesSection />
        </Suspense>
      </div>
    </main>
  );
}
