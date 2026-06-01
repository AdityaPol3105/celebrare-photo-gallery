import React from "react";

export function PhotoCard({ photo, isFavorite, onToggleFavorite }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col border border-gray-100">
      <div className="relative aspect-video w-full bg-gray-100 overflow-hidden">
        <img
          src={photo.download_url}
          alt={photo.author}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      
      <div className="p-4 flex items-center justify-between mt-auto">
        <p className="text-gray-800 font-medium truncate pr-2">
          {photo.author}
        </p>
        
        <button
          onClick={() => onToggleFavorite(photo.id)}
          className="focus:outline-none p-2 rounded-full hover:bg-red-50 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className={`w-6 h-6 transition-transform active:scale-95 ${
              isFavorite 
                ? "fill-red-500 stroke-red-500" 
                : "fill-transparent stroke-gray-400 hover:stroke-red-400"
            }`}
            strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>
      </div>
    </div>
  );
}