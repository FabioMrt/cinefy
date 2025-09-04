"use client";

import Image from "next/image";
import Link from "next/link";
import RatingStars from "./RatingStars";
import { cn } from "@/lib/utils";

interface MovieCardProps {
  id: number;
  title: string;
  year: number;
  overview: string;
  rating?: number;
  posterPath?: string;
  className?: string;
}

export default function MovieCard({
  id,
  title,
  year,
  overview,
  rating = 7.5,
  posterPath,
  className,
}: MovieCardProps) {
  return (
    <Link
      href={`/movie/${id}`}
      className={cn(
        "group block space-y-3 transition-transform hover:scale-105",
        className
      )}
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-white/5">
        <Image
          src={posterPath || "/placeholders/poster.svg"}
          alt={`Poster do filme ${title}`}
          fill
          className="object-cover transition-opacity group-hover:opacity-80"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      </div>
      
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-brand-mid transition-colors">
            {title}
          </h3>
          <span className="text-sm text-foreground-secondary shrink-0">
            {year}
          </span>
        </div>
        
        <p className="text-sm text-foreground-secondary line-clamp-3">
          {overview}
        </p>
        
        <RatingStars rating={rating} size="sm" />
      </div>
    </Link>
  );
}
