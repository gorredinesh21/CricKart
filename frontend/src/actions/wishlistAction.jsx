import axios from "axios";
import {
  WISHLIST_GET_REQUEST,
  WISHLIST_GET_SUCCESS,
  WISHLIST_GET_FAIL,
  WISHLIST_ADD_REQUEST,
  WISHLIST_ADD_SUCCESS,
  WISHLIST_ADD_FAIL,
  WISHLIST_REMOVE_REQUEST,
  WISHLIST_REMOVE_SUCCESS,
  WISHLIST_REMOVE_FAIL,
  CLEAR_ERRORS,
} from "../constants/wishlistConstant";

// Get the logged-in user's wishlist
export const getWishlist = () => async (dispatch) => {
  try {
    dispatch({ type: WISHLIST_GET_REQUEST });

    const { data } = await axios.get("/api/v1/wishlist");

    dispatch({ type: WISHLIST_GET_SUCCESS, payload: data.wishlist });
  } catch (error) {
    dispatch({
      type: WISHLIST_GET_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// Add a product to the wishlist
export const addToWishlist = (productId) => async (dispatch) => {
  try {
    dispatch({ type: WISHLIST_ADD_REQUEST });

    const config = { headers: { "Content-Type": "application/json" } };
    const { data } = await axios.post(
      "/api/v1/wishlist",
      { productId },
      config
    );

    dispatch({ type: WISHLIST_ADD_SUCCESS, payload: data.message });
    // refresh the populated list after adding
    dispatch(getWishlist());
  } catch (error) {
    dispatch({
      type: WISHLIST_ADD_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// Remove a product from the wishlist
export const removeFromWishlist = (productId) => async (dispatch) => {
  try {
    dispatch({ type: WISHLIST_REMOVE_REQUEST });

    const { data } = await axios.delete(`/api/v1/wishlist/${productId}`);

    dispatch({ type: WISHLIST_REMOVE_SUCCESS, payload: data.message });
    dispatch(getWishlist());
  } catch (error) {
    dispatch({
      type: WISHLIST_REMOVE_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// Clear wishlist errors
export const clearErrors = () => async (dispatch) => {
  dispatch({ type: CLEAR_ERRORS });
};
