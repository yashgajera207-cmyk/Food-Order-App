import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { incrementQty, decrementQty, removeFromCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import "./Cart.css";

export default function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loginWithRedirect } = useAuth0();

  // ✅ Total calculation
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );


  const handleCheckout = () => {
    if (!isAuthenticated) {
      alert("Please login to continue");
      loginWithRedirect();
      return;
    }

    navigate("/checkout");
  };

  return (
    <div className="cart">
      <h2>Your Cart 🛒</h2>

      {/* EMPTY */}
      {items.length === 0 && (
        <div className="empty">
          <p>No items added to cart</p>
        </div>
      )}

      {items.map((item) => (
        <div key={item.id} className="cart-item">
          {/* LEFT */}
          <div className="left">
            <img
              src={item.image ? item.image : "https://via.placeholder.com/100"}
              alt={item.name}
            />

            <div className="info">
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>

              <button
                className="remove-btn"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Remove
              </button>
            </div>
          </div>

          <div className="right">
            <div className="qty-box">
              <button onClick={() => dispatch(decrementQty(item.id))}>−</button>

              <span>{item.quantity}</span>

              <button onClick={() => dispatch(incrementQty(item.id))}>+</button>
            </div>

            <div className="item-total">₹{item.price * item.quantity}</div>
          </div>
        </div>
      ))}


      {items.length > 0 && (
        <div className="cart-footer">
          <h3>Total: ₹{total}</h3>

          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}
