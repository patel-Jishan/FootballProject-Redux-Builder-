export const getMatches = () => async (dispatch) => {
  dispatch({ type: "FETCH_REQ" });

  try {
    const res = await fetch(
      "https://jsonmock.hackerrank.com/api/football_matches?page=2"
    );
    const data = await res.json();

    dispatch({ type: "FETCH_SUCCESS", payload: data.data });
  } catch (error) {
    dispatch({ type: "FETCH_FAIL" });
  }
};

export const loginUser = () => ({ type: "LOGIN_SUCCESS" });

// ⭐ Save + Sync Favorites to sessionStorage
export const addFavorite = (match) => {
  return (dispatch, getState) => {
    dispatch({ type: "ADD_FAV", payload: match });
    sessionStorage.setItem("favorites", JSON.stringify(getState().favorites));
  };
};

export const removeFavorite = (id) => {
  return (dispatch, getState) => {
    dispatch({ type: "REMOVE_FAV", payload: id });
    sessionStorage.setItem("favorites", JSON.stringify(getState().favorites));
  };
};
