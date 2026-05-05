import React from "react";
import { useSelector } from "react-redux";
import "./Orders.css";

export default function Orders() {
  const orders = useSelector((state) => state.orders.list);

  return (
    <div className="orders">
      <h2>My Orders 📦</h2>

      {orders.length === 0 && <p className="empty">No orders yet</p>}

      {orders.map((order) => (
        <div key={order.id} className="order-card">
          {/* HEADER */}
          <div className="order-header">
            <span>Order #{order.id}</span>
            <span>{order.date}</span>
          </div>

          {order.items.map((item) => (
            <div key={item.id} className="order-item">
              <div className="left">
                <img
                  src={item.image || "https://via.placeholder.com/60"}
                  alt={item.name}
                />
                <span>
                  {item.name} x {item.quantity}
                </span>
              </div>

              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}

          <div className="order-total">Total: ₹{order.total}</div>
        </div>
      ))}
    </div>
  );
}
