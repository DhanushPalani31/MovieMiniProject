import React, { useState } from "react";

const StarRating = ({ rating = 0, onRate }) => {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex gap-1 text-yellow-400 cursor-pointer">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => onRate(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          className={`transition-transform transform ${star <= (hover || rating) ? "scale-125" : ""}`}
        >
          {star <= (hover || rating) ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
};

export default StarRating;
