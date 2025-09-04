import Image from "next/image";
import Badge from "@/components/Badge";
import RatingStars from "@/components/RatingStars";
import Section from "@/components/Section";
import SectionHeader from "@/components/SectionHeader";
import Skeleton from "@/components/Skeleton";
import { 
  getMovieDetails, 
  getMovieCredits, 
  getMovieImages, 
  getImageUrl, 
  formatReleaseDate, 
  formatRuntime 
} from "@/lib/tmdb";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";

interface MoviePageProps {
  params: Promise<{ id: string }>;
}

async function MovieContent({ movieId }: { movieId: number }) {
  const [movie, credits, images] = await Promise.all([
    getMovieDetails(movieId),
    getMovieCredits(movieId),
    getMovieImages(movieId),
  ]);

  if (!movie) {
    notFound();
  }

  const backdropUrl = getImageUrl(movie.backdrop_path, "w1280", "backdrop");
  const posterUrl = getImageUrl(movie.poster_path, "w500", "poster");
  const releaseYear = formatReleaseDate(movie.release_date);
  const runtime = formatRuntime(movie.runtime);
  const country = movie.production_countries?.[0]?.name || "N/A";
  
  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
        {/* Background Image */}
        {backdropUrl ? (
          <Image
            src={backdropUrl}
            alt={`Backdrop de ${movie.title}`}
            fill
            quality={100}
            className="object-cover opacity-90"
            priority
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-700" />
        )}
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        
        {/* Content */}
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-4 pb-12">
            <div className="flex flex-col md:flex-row gap-8 items-end">
              {/* Poster */}
              <div className="relative w-48 h-72 shrink-0 rounded-lg overflow-hidden bg-white/10">
                <Image
                  src={posterUrl || "/placeholders/poster.svg"}
                  alt={`Poster do filme ${movie.title}`}
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Movie Info */}
              <div className="flex-1 space-y-4">
                <div>
                  <h1 className="text-4xl md:text-5xl font-semibold text-foreground mb-2">
                    {movie.title}
                  </h1>
                  {movie.tagline && (
                    <p className="text-lg italic text-foreground-secondary mb-4">
                      "{movie.tagline}"
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-4 text-foreground-secondary">
                    <span>{releaseYear}</span>
                    <span>•</span>
                    <span>{runtime}</span>
                    <span>•</span>
                    <span>{country}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {movie.genres?.map((genre) => (
                    <Badge key={genre.id} variant="genre">
                      {genre.name}
                    </Badge>
                  ))}
                </div>
                
                <RatingStars rating={movie.vote_average} />
                
                <p className="text-foreground-secondary max-w-3xl text-lg leading-relaxed">
                  {movie.overview}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Content Sections */}
      <div className="container mx-auto px-4 py-12 space-y-12">
        {/* Cast Section */}
        {credits?.cast && credits.cast.length > 0 && (
          <Section>
            <SectionHeader
              title="Elenco"
              subtitle="Principais atores do filme"
            />
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {credits.cast.slice(0, 12).map((actor) => (
                <div key={actor.id} className="text-center space-y-2">
                  <div className="relative w-full aspect-square rounded-full overflow-hidden bg-white/10">
                  <Link href={`/actor/${actor.id}`}>
                    <Image
                      src={getImageUrl(actor.profile_path, "w185", "profile") || "/placeholders/profile.svg"}
                      alt={`Foto de ${actor.name}`}
                      fill
                      quality={100}
                      className="object-cover"
                    />
                    </Link>
                  </div>
                  <p className="text-sm font-medium text-foreground">{actor.name}</p>
                  
                  <p className="text-xs text-foreground-secondary">{actor.character}</p>
                </div>
              ))}
            </div>
          </Section>
        )}
        
        {/* Gallery Section */}
        {images?.backdrops && images.backdrops.length > 0 && (
          <Section>
            <SectionHeader
              title="Galeria"
              subtitle="Imagens e cenas do filme"
            />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.backdrops.slice(0, 8).map((image, index) => (
                <div 
                  key={index}
                  className="relative aspect-video rounded-lg overflow-hidden bg-white/10"
                >
                  <Image
                    src={getImageUrl(image.file_path, "w780", "backdrop") || ""}
                    alt={`Imagem ${index + 1} de ${movie.title}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </Section>
        )}
      </div>
    </>
  );
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const movieId = parseInt(id);

  if (isNaN(movieId)) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <Suspense fallback={<MoviePageSkeleton />}>
        <MovieContent movieId={movieId} />
      </Suspense>
    </main>
  );
}

function MoviePageSkeleton() {
  return (
    <>
      {/* Hero Skeleton */}
      <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
        <Skeleton className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-4 pb-12">
            <div className="flex flex-col md:flex-row gap-8 items-end">
              <Skeleton className="w-48 h-72 shrink-0" variant="rounded" />
              
              <div className="flex-1 space-y-4">
                <div className="space-y-2">
                  <Skeleton className="h-12 w-3/4" />
                  <Skeleton className="h-6 w-1/2" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
                
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16" variant="rounded" />
                  <Skeleton className="h-6 w-20" variant="rounded" />
                  <Skeleton className="h-6 w-14" variant="rounded" />
                </div>
                
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-20 w-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Content Skeleton */}
      <div className="container mx-auto px-4 py-12 space-y-12">
        <Section>
          <SectionHeader title="Carregando..." subtitle="Aguarde enquanto buscamos as informações..." />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="text-center space-y-2">
                <Skeleton className="w-full aspect-square" variant="circle" />
                <Skeleton className="h-4 w-3/4 mx-auto" />
                <Skeleton className="h-3 w-1/2 mx-auto" />
              </div>
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
