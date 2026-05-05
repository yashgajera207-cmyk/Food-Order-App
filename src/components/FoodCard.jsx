import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { useAuth0 } from "@auth0/auth0-react";
import "./FoodCard.css";

export default function FoodCard({ food }) {
  const dispatch = useDispatch();
  const { isAuthenticated, loginWithRedirect } = useAuth0();


  const cartItems = useSelector((state) => state.cart.items);

  const isInCart = cartItems.some((item) => item.id === food.id);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      loginWithRedirect();
      return;
    }

    if (!isInCart) {
      dispatch(addToCart(food));
    }
  };

  return (
    <div className="food-card">
  <div className="food-img">
  <img src={food.image} alt={food.name} />

    <span className="rating">⭐ 4.5</span>
  </div>

  <div className="food-info">
    <h3>{food.name}</h3>
    <p>Delicious & fresh food</p>

    <div className="price">₹{food.price}</div>

    <button
      className={`add-btn ${isInCart ? "added" : ""}`}
      disabled={isInCart}
      onClick={handleAddToCart}
    >
      {isInCart ? "✔ Added" : "Add to Cart"}
    </button>
  </div>
</div>
  );
}