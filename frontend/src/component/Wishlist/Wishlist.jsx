import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useAlert } from "react-alert";
import DeleteIcon from "@mui/icons-material/Delete";
import Button from "@mui/material/Button";
import MetaData from "../layouts/MataData/MataData";
import CricketBallLoader from "../layouts/loader/Loader";
import {
  getWishlist,
  removeFromWishlist,
  clearErrors,
} from "../../actions/wishlistAction";
import "./Wishlist.css";

const Wishlist = () => {
  const dispatch = useDispatch();
  const alert = useAlert();

  const { wishlist, loading, error } = useSelector((state) => state.wishlist);

  useEffect(() => {
    dispatch(getWishlist());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      alert.error(error);
      dispatch(clearErrors());
    }
  }, [dispatch, error, alert]);

  const handleRemove = (productId) => {
    dispatch(removeFromWishlist(productId));
    alert.success("Removed from wishlist");
  };

  return (
    <>
      <MetaData title="My Wishlist - CrickKart" />
      {loading ? (
        <CricketBallLoader />
      ) : (
        <div className="wishlist_container">
          <h2 className="wishlist_heading">My Wishlist</h2>

          {!wishlist || wishlist.length === 0 ? (
            <div className="wishlist_empty">
              <p>Your wishlist is empty.</p>
              <Link to="/products" className="wishlist_shop_link">
                Browse products
              </Link>
            </div>
          ) : (
            <div className="wishlist_grid">
              {wishlist.map((item) => (
                <div className="wishlist_card" key={item._id}>
                  <Link to={`/product/${item._id}`} className="wishlist_card_link">
                    <img
                      src={item.images && item.images[0] && item.images[0].url}
                      alt={item.name}
                      className="wishlist_card_img"
                    />
                    <h4 className="wishlist_card_name">{item.name}</h4>
                    <p className="wishlist_card_price">₹ {item.price}</p>
                  </Link>
                  <Button
                    variant="outlined"
                    color="secondary"
                    startIcon={<DeleteIcon />}
                    onClick={() => handleRemove(item._id)}
                    className="wishlist_remove_btn"
                  >
                    Remove
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default Wishlist;
