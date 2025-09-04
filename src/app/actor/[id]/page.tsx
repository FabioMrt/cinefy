import Image from "next/image";
import MovieCard from "@/components/MovieCard";
import Section from "@/components/Section";
import SectionHeader from "@/components/SectionHeader";
import Skeleton from "@/components/Skeleton";
import { 
  getActorDetails, 
  getActorMovies, 
  getImageUrl, 
  formatReleaseDate 
} from "@/lib/tmdb";
import { notFound } from "next/navigation";
import { Suspense } from "react";

interface ActorPageProps {
  params: Promise<{ id: string }>;
}

async function ActorContent({ actorId }: { actorId: number }) {
  const [actor, movies] = await Promise.all([
    getActorDetails(actorId),
    getActorMovies(actorId),
  ]);

  if (!actor) {
    notFound();
  }

  const profileUrl = getImageUrl(actor.profile_path, "h632", "profile");
  const birthDate = actor.birthday ? new Date(actor.birthday).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }) : "N/A";
  
  // Filtrar e ordenar filmes por popularidade/data
  const featuredMovies = movies
    .filter(movie => movie.poster_path) // Apenas filmes com poster
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 10);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Actor Profile */}
      <div className="flex flex-col md:flex-row gap-12 mb-16">
        {/* Profile Photo */}
        <div className="flex-shrink-0">
          <div className="relative w-64 h-64 mx-auto md:mx-0 rounded-full overflow-hidden bg-white/10">
            <Image
              src={profileUrl || "/placeholders/profile.svg"}
              alt={`Foto de ${actor.name}`}
              fill
              className="object-cover"
            />
          </div>
        </div>
        
        {/* Actor Info */}
        <div className="flex-1 space-y-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-semibold text-foreground mb-4">
              {actor.name}
            </h1>
            
            <div className="space-y-2 text-foreground-secondary">
              <div className="flex flex-col sm:flex-row sm:gap-8">
                <div>
                  <span className="font-medium">Nascimento:</span> {birthDate}
                </div>
                {actor.place_of_birth && (
                  <div>
                    <span className="font-medium">Local:</span> {actor.place_of_birth}
                  </div>
                )}
              </div>
              <div>
                <span className="font-medium">Conhecido por:</span> {actor.known_for_department}
              </div>
              {actor.deathday && (
                <div>
                  <span className="font-medium">Falecimento:</span> {new Date(actor.deathday).toLocaleDateString('pt-BR')}
                </div>
              )}
            </div>
          </div>
          
          {actor.biography && (
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-3">Biografia</h2>
              <p className="text-foreground-secondary leading-relaxed">
                {actor.biography}
              </p>
            </div>
          )}
        </div>
      </div>
      
      {/* Featured Movies */}
      {featuredMovies.length > 0 && (
        <Section>
          <SectionHeader
            title="Filmes em Destaque"
            subtitle="Principais trabalhos do ator"
          />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {featuredMovies.map((movie) => (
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
      )}
    </div>
  );
}

export default async function ActorPage({ params }: ActorPageProps) {
  const { id } = await params;
  const actorId = parseInt(id);

  if (isNaN(actorId)) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <Suspense fallback={<ActorPageSkeleton />}>
        <ActorContent actorId={actorId} />
      </Suspense>
    </main>
  );
}

function ActorPageSkeleton() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Profile Skeleton */}
      <div className="flex flex-col md:flex-row gap-12 mb-16">
        <div className="flex-shrink-0">
          <Skeleton className="w-64 h-64 mx-auto md:mx-0" variant="circle" />
        </div>
        
        <div className="flex-1 space-y-6">
          <div className="space-y-4">
            <Skeleton className="h-12 w-2/3" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-4 w-1/4" />
            </div>
          </div>
          
          <div className="space-y-3">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </div>
      
      {/* Movies Skeleton */}
      <Section>
        <SectionHeader title="Carregando..." subtitle="Buscando filmes do ator..." />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-[2/3] w-full" variant="rounded" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
