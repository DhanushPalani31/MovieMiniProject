import React, { useState} from "react";
import { FaStar } from "react-icons/fa";

export default function Rating({ movieId, ratingData, setRatingData }) {
  const [userRating, setUserRating] = useState(0);
  const average =
    ratingData[movieId]?.count > 0
      ? ratingData[movieId].total / ratingData[movieId].count
      : 0;

  const handleClick = (value) => {
    setUserRating(value);

    setRatingData((prev) => {
      const prevData = prev[movieId] || { total: 0, count: 0 };
      return {
        ...prev,
        [movieId]: {
          total: prevData.total + value,
          count: prevData.count + 1,
        },
      };
    });
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex">
        {[...Array(5)].map((_, index) => {
          const starValue = index + 1;
          return (
            <FaStar
              key={index}
              size={24}
              className="cursor-pointer transition-transform duration-200"
              color={starValue <= userRating ? "#ffc107" : "#e4e5e9"}
              onClick={() => handleClick(starValue)}
            />
          );
        })}
      </div>
      <span className="ml-2 text-gray-700">
        {average.toFixed(1)} / 5
      </span>
    </div>
  );
}
