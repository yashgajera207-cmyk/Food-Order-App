import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";
import { addOrder } from "../redux/orderSlice";
import { useNavigate } from "react-router-dom";
import Toast from "../components/Toast";
import "./Checkout.css";

export default function Checkout() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate(); 


  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });


  const [toast, setToast] = useState({
    msg: "",
    type: "",
  });


  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: "", type: "" }), 2500);
  };


  const handlePlaceOrder = () => {
    if (!form.name || !form.phone || !form.address) {
      showToast("Please fill all details", "error");
      return;
    }


    const newOrder = {
      id: Date.now(),
      items,
      total,
      user: form,
      date: new Date().toLocaleString(),
    };

    dispatch(addOrder(newOrder)); // 🔥 SAVE ORDER
    dispatch(clearCart()); // clear cart

    showToast("🎉 Order placed successfully!", "success");


    setTimeout(() => {
      navigate("/orders");
    }, 1200);


    setForm({
      name: "",
      phone: "",
      address: "",
    });
  };

  return (
    <div className="checkout">
      <h2>Checkout 🧾</h2>

      <div className="checkout-container">

        <div className="checkout-form">
          <h3>Delivery Details</h3>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Full Address"
            value={form.address}
            onChange={handleChange}
          />
        </div>


        <div className="checkout-summary">
          <h3>Order Summary</h3>

          {items.length === 0 && <p className="empty">No items in cart</p>}

          {items.map((item) => (
            <div key={item.id} className="summary-item">
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}

          <div className="summary-total">
            <h4>Total</h4>
            <h4>₹{total}</h4>
          </div>

          <button
            className="place-btn"
            onClick={handlePlaceOrder}
            disabled={items.length === 0}
          >
            Place Order
          </button>
        </div>
      </div>

      {/* TOAST */}
      <Toast message={toast.msg} type={toast.type} show={!!toast.msg} />
    </div>
  );
}
