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

export const wishlistReducer = (state = { wishlist: [] }, action) => {
  switch (action.type) {
    case WISHLIST_GET_REQUEST:
    case WISHLIST_ADD_REQUEST:
    case WISHLIST_REMOVE_REQUEST:
      return { ...state, loading: true };

    case WISHLIST_GET_SUCCESS:
      return { ...state, loading: false, wishlist: action.payload };

    case WISHLIST_ADD_SUCCESS:
    case WISHLIST_REMOVE_SUCCESS:
      return { ...state, loading: false, message: action.payload };

    case WISHLIST_GET_FAIL:
    case WISHLIST_ADD_FAIL:
    case WISHLIST_REMOVE_FAIL:
      return { ...state, loading: false, error: action.payload };

    case CLEAR_ERRORS:
      return { ...state, error: null };

    default:
      return state;
  }
};
