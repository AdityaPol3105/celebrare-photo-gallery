import React, { useState, useReducer, useMemo, useCallback } from "react";
import { useFetchPhotos } from "./hooks/useFetchPhotos";
import { favoritesReducer, initialFavoritesState } from "./reducers/favoritesReducer";
import { SearchBar } from "./components/SearchBar";
import { PhotoCard } from "./components/PhotoCard";

export default function App() {
  const { photos, loading, error } = useFetchPhotos();
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, dispatch] = useReducer(favoritesReducer, initialFavoritesState);

  // Optimization: useCallback for the search input handler
  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  // Optimization: useMemo to filter the fetched list in real-time
  const filteredPhotos = useMemo(() => {
    if (!searchQuery.trim()) return photos;
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [photos, searchQuery]);

  // Toggle favorite action dispatcher
  const toggleFavorite = useCallback((id) => {
    dispatch({ type: "TOGGLE_FAVORITE", payload: id });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Photo Gallery</h1>
            <p className="text-sm text-gray-500 mt-1">
              Showing {filteredPhotos.length} of {photos.length} photos
            </p>
          </div>
          <SearchBar value={searchQuery} onChange={handleSearchChange} />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Loading Spinner State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            <p className="text-gray-500 font-medium">Loading photos...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="max-w-md mx-auto bg-red-50 border border-red-200 text-red-700 p-6 rounded-xl text-center">
            <p className="font-semibold text-lg mb-1">Error</p>
            <p className="text-sm opacity-90">{error}</p>
          </div>
        )}

        {/* Responsive Grid Layout (Desktop: 4, Tablet: 2, Mobile: 1) */}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPhotos.map((photo) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                isFavorite={favorites.includes(photo.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}