// Load from sessionStorage (if available)
const savedFavorites = JSON.parse(sessionStorage.getItem("favorites")) || [];

const initialState = {
  isLoading: false,
  isError: false,
  footballMatches: [],
  favorites: savedFavorites, // updated ✔
  isAuth: false,
  user: null,
};

export const reducer = (state = initialState, action) => {
  let updatedFavorites;

  switch (action.type) {
    case "FETCH_REQ":
      return { ...state, isLoading: true };

    case "FETCH_SUCCESS":
      return { ...state, isLoading: false, footballMatches: action.payload };

    case "FETCH_FAIL":
      return { ...state, isError: true, isLoading: false };

    case "LOGIN_SUCCESS":
      return { ...state, isAuth: true, user: action.payload };

    case "LOAD_FAV":
      return { ...state, favorites: action.payload };

    case "ADD_FAV": {
      const exists = state.favorites.some(
        (m) => m.match_id === action.payload.match_id
      );
      if (exists) return state;

      updatedFavorites = [...state.favorites, action.payload];
      sessionStorage.setItem("favorites", JSON.stringify(updatedFavorites)); // ✔ Save
      return { ...state, favorites: updatedFavorites };
    }

    case "REMOVE_FAV": {
      updatedFavorites = state.favorites.filter(
        (m) => m.match_id !== action.payload
      );
      sessionStorage.setItem("favorites", JSON.stringify(updatedFavorites)); // ✔ Update
      return { ...state, favorites: updatedFavorites };
    }

    default:
      return state;
  }
};
