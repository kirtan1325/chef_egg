import React from 'react';
import { Star, StarHalf } from 'lucide-react';

const StarRating = ({ rating, size = 16 }) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center text-yellow-400">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`f-${i}`} size={size} className="fill-yellow-400" />
      ))}
      {hasHalf && <StarHalf key="half" size={size} className="fill-yellow-400" />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`e-${i}`} size={size} className="text-gray-600" />
      ))}
    </div>
  );
};

export default StarRating;
