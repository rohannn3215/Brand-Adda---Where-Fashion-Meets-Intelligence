import React from 'react';
import { Star } from 'lucide-react';

export const RatingStars = ({ rating = 4.8, reviewsCount, showText = true }) => {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center text-amber-400">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < Math.floor(rating)
                ? "fill-amber-400 text-amber-400"
                : i < rating
                ? "fill-amber-200 text-amber-400"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>
      {showText && (
        <span className="text-xs font-semibold text-gray-700">
          {rating.toFixed(1)} {reviewsCount && <span className="text-gray-400 font-normal">({reviewsCount})</span>}
        </span>
      )}
    </div>
  );
};
