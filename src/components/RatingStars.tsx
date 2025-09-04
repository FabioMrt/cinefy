"use client";

import { Star, StarHalf } from "@phosphor-icons/react";

interface RatingStarsProps {
  rating: number;
  maxRating?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  className?: string;
}

export default function RatingStars({ 
  rating, 
  maxRating = 10, 
  size = "md",
  showValue = true,
  className = ""
}: RatingStarsProps) {
  const normalizedRating = (rating / maxRating) * 5;
  const fullStars = Math.floor(normalizedRating);
  const hasHalfStar = normalizedRating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  const sizes = {
    sm: 12,
    md: 16,
    lg: 20,
  };

  const starSize = sizes[size];

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="flex items-center">
        {/* Estrelas preenchidas */}
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star
            key={`full-${i}`}
            size={starSize}
            weight="fill"
            className="text-yellow-400"
          />
        ))}
        
        {/* Estrela pela metade */}
        {hasHalfStar && (
          <StarHalf
            size={starSize}
            weight="fill"
            className="text-yellow-400"
          />
        )}
        
        {/* Estrelas vazias */}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <Star
            key={`empty-${i}`}
            size={starSize}
            className="text-white/20"
          />
        ))}
      </div>
      
      {showValue && (
        <span className="text-sm text-foreground-secondary ml-1">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
