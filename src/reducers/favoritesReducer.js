// Initial state fetches existing data from localStorage if available
export const initialFavoritesState = (() => {
  const saved = localStorage.getItem("fav_photos");
  return saved ? JSON.parse(saved) : [];
})();

export function favoritesReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_FAVORITE": {
      const exists = state.some((id) => id === action.payload);
      let updatedState;
      
      if (exists) {
        // Remove from favorites if it already exists
        updatedState = state.filter((id) => id !== action.payload);
      } else {
        // Add to favorites if it doesn't exist
        updatedState = [...state, action.payload];
      }
      
      // Persist to localStorage on every modification
      localStorage.setItem("fav_photos", JSON.stringify(updatedState));
      return updatedState;
    }
    default:
      return state;
  }
}