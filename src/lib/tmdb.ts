// ================================
// TMDB API Integration - Stubs
// ================================
//
// IMPORTANTE: Este arquivo contém apenas stubs e estruturas para futura integração
// com a API do The Movie Database (TMDB). Nenhuma requisição real é feita nesta etapa.
//
// SEGURANÇA: A TMDB_API_KEY deve ser mantida como variável de ambiente server-side.
// NUNCA expor a chave da API no código cliente (browser).

// URLs base da API TMDB
export const TMDB_BASE_URL = "https://api.themoviedb.org/3";
export const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

// Tamanhos de imagem disponíveis
export const POSTER_SIZES = {
  w92: "w92",
  w154: "w154", 
  w185: "w185",
  w342: "w342",
  w500: "w500",
  w780: "w780",
  original: "original",
} as const;

export const BACKDROP_SIZES = {
  w300: "w300",
  w780: "w780", 
  w1280: "w1280",
  original: "original",
} as const;

export const PROFILE_SIZES = {
  w45: "w45",
  w185: "w185",
  h632: "h632",
  original: "original",
} as const;

// ================================
// Types - TODO: Implementar tipos completos
// ================================

export interface Movie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  release_date: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids: number[];
  adult: boolean;
  video: boolean;
  original_language: string;
  // TODO: Adicionar campos adicionais conforme necessário
}

export interface MovieDetails extends Movie {
  runtime: number;
  genres: Genre[];
  production_countries: ProductionCountry[];
  spoken_languages: SpokenLanguage[];
  production_companies: ProductionCompany[];
  budget: number;
  revenue: number;
  homepage: string;
  imdb_id: string;
  status: string;
  tagline: string;
  // TODO: Adicionar mais campos dos detalhes
}

export interface Actor {
  id: number;
  name: string;
  profile_path: string | null;
  popularity: number;
  known_for_department: string;
  character?: string; // Para credits de filmes
  job?: string; // Para crew
  // TODO: Implementar campos completos
}

export interface ActorDetails extends Actor {
  birthday: string | null;
  deathday: string | null;
  place_of_birth: string | null;
  biography: string;
  homepage: string | null;
  imdb_id: string;
  // TODO: Adicionar mais campos
}

export interface Genre {
  id: number;
  name: string;
}

export interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface SpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}

export interface ProductionCompany {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
}

// ================================
// API Functions - Implementação Real
// ================================

// Configuração base para requisições
const API_CONFIG = {
  headers: {
    'Authorization': `Bearer ${process.env.TMDB_READ_ACCESS_TOKEN}`,
    'Content-Type': 'application/json;charset=utf-8',
  },
};

// Helper para fazer requisições à API
async function fetchTMDB(endpoint: string, params: Record<string, string> = {}) {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  
  // Adicionar parâmetros padrão
  url.searchParams.set('language', 'pt-BR');
  
  // Adicionar parâmetros customizados
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  const response = await fetch(url.toString(), API_CONFIG);
  
  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.status} ${response.statusText}`);
  }
  
  return response.json();
}

export async function getPopularMovies(): Promise<Movie[]> {
  try {
    const data = await fetchTMDB(ENDPOINTS.POPULAR_MOVIES);
    return data.results || [];
  } catch (error) {
    console.error('Erro ao buscar filmes populares:', error);
    return [];
  }
}

export async function getLatestMovies(): Promise<Movie[]> {
  try {
    const data = await fetchTMDB(ENDPOINTS.NOW_PLAYING);
    return data.results || [];
  } catch (error) {
    console.error('Erro ao buscar lançamentos:', error);
    return [];
  }
}

export async function getTopRatedMovies(): Promise<Movie[]> {
  try {
    const data = await fetchTMDB(ENDPOINTS.TOP_RATED);
    return data.results || [];
  } catch (error) {
    console.error('Erro ao buscar filmes bem avaliados:', error);
    return [];
  }
}

export async function getMovieDetails(id: number): Promise<MovieDetails | null> {
  try {
    const data = await fetchTMDB(ENDPOINTS.MOVIE_DETAILS(id));
    return data;
  } catch (error) {
    console.error(`Erro ao buscar detalhes do filme ${id}:`, error);
    return null;
  }
}

export async function getMovieCredits(movieId: number): Promise<{
  cast: Actor[];
  crew: any[];
} | null> {
  try {
    const data = await fetchTMDB(ENDPOINTS.MOVIE_CREDITS(movieId));
    return data;
  } catch (error) {
    console.error(`Erro ao buscar elenco do filme ${movieId}:`, error);
    return null;
  }
}

export async function getMovieImages(movieId: number): Promise<{
  backdrops: any[];
  posters: any[];
} | null> {
  try {
    const data = await fetchTMDB(ENDPOINTS.MOVIE_IMAGES(movieId));
    return data;
  } catch (error) {
    console.error(`Erro ao buscar imagens do filme ${movieId}:`, error);
    return null;
  }
}

export async function getActorDetails(id: number): Promise<ActorDetails | null> {
  try {
    const data = await fetchTMDB(ENDPOINTS.PERSON_DETAILS(id));
    return data;
  } catch (error) {
    console.error(`Erro ao buscar detalhes do ator ${id}:`, error);
    return null;
  }
}

export async function getActorMovies(actorId: number): Promise<Movie[]> {
  try {
    const data = await fetchTMDB(ENDPOINTS.PERSON_MOVIES(actorId));
    return data.cast || [];
  } catch (error) {
    console.error(`Erro ao buscar filmes do ator ${actorId}:`, error);
    return [];
  }
}

export async function searchMovies(query: string, page: number = 1): Promise<{
  results: Movie[];
  total_pages: number;
  total_results: number;
}> {
  try {
    const data = await fetchTMDB(ENDPOINTS.SEARCH_MOVIES, {
      query: encodeURIComponent(query),
      page: page.toString(),
    });
    return data;
  } catch (error) {
    console.error(`Erro ao buscar filmes com "${query}":`, error);
    return { results: [], total_pages: 0, total_results: 0 };
  }
}

export async function searchActors(query: string, page: number = 1): Promise<{
  results: Actor[];
  total_pages: number;
  total_results: number;
}> {
  try {
    const data = await fetchTMDB(ENDPOINTS.SEARCH_PEOPLE, {
      query: encodeURIComponent(query),
      page: page.toString(),
    });
    return data;
  } catch (error) {
    console.error(`Erro ao buscar atores com "${query}":`, error);
    return { results: [], total_pages: 0, total_results: 0 };
  }
}

export async function getMovieGenres(): Promise<Genre[]> {
  try {
    const data = await fetchTMDB(ENDPOINTS.MOVIE_GENRES);
    return data.genres || [];
  } catch (error) {
    console.error('Erro ao buscar gêneros:', error);
    return [];
  }
}

// ================================
// Utility Functions
// ================================

export function getImageUrl(
  path: string | null,
  size: keyof typeof POSTER_SIZES | keyof typeof BACKDROP_SIZES | keyof typeof PROFILE_SIZES,
  type: "poster" | "backdrop" | "profile" = "poster"
): string | null {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

export function formatReleaseDate(dateString: string): string {
  const date = new Date(dateString);
  return date.getFullYear().toString();
}

export function formatRuntime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours}h ${remainingMinutes}min`;
}

// ================================
// Endpoints para referência futura
// ================================

export const ENDPOINTS = {
  // Movies
  POPULAR_MOVIES: "/movie/popular",
  NOW_PLAYING: "/movie/now_playing", 
  UPCOMING: "/movie/upcoming",
  TOP_RATED: "/movie/top_rated",
  MOVIE_DETAILS: (id: number) => `/movie/${id}`,
  MOVIE_CREDITS: (id: number) => `/movie/${id}/credits`,
  MOVIE_IMAGES: (id: number) => `/movie/${id}/images`,
  
  // People  
  POPULAR_PEOPLE: "/person/popular",
  PERSON_DETAILS: (id: number) => `/person/${id}`,
  PERSON_MOVIES: (id: number) => `/person/${id}/movie_credits`,
  
  // Search
  SEARCH_MOVIES: "/search/movie",
  SEARCH_PEOPLE: "/search/person",
  SEARCH_MULTI: "/search/multi",
  
  // Genres
  MOVIE_GENRES: "/genre/movie/list",
} as const;

/*
NOTAS PARA IMPLEMENTAÇÃO FUTURA:

1. Adicionar TMDB_API_KEY ao arquivo .env:
   TMDB_API_KEY=sua_chave_aqui

2. Exemplo de requisição:
   const response = await fetch(`${TMDB_BASE_URL}${endpoint}?api_key=${process.env.TMDB_API_KEY}&language=pt-BR`);

3. Implementar cache/SWR para otimizar performance

4. Adicionar tratamento de erro robusto

5. Considerar implementar rate limiting

6. Para produção, usar server components ou API routes para manter a chave segura
*/
