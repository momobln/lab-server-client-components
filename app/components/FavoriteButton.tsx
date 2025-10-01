// app/components/FavoriteButton.tsx
"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);

  const toggleFavorite = () => setIsFavorited(!isFavorited);

  return (
    <button
      onClick={toggleFavorite}
      className={`mt-4 px-4 py-2 rounded-md text-white font-semibold ${
        isFavorited ? "bg-red-500 hover:bg-red-600" : "bg-gray-400 hover:bg-gray-500"
      }`}
    >
      {isFavorited ? " Favorited" : "♡ Favorite"}
    </button>
  );
}
