import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="hero">
        <div className="hero-left">
          <h1>
            Delicious Food <span>Delivered Fast</span> 🍔
          </h1>
          <p>Order from your favorite restaurants with just one click.</p>

          <button onClick={() => navigate("/food")}>Explore Menu</button>
        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            alt="food"
          />
        </div>
      </div>

      <section className="featured">
        <h2>🔥 Popular Dishes</h2>

        <div className="featured-grid">
          <div className="card">🍕 Pizza</div>
          <div className="card">🍔 Burger</div>
          <div className="card">🍜 Noodles</div>
          <div className="card">🍩 Dessert</div>
        </div>
      </section>

   
      <section className="steps">
        <h2>How It Works 🚀</h2>

        <div className="steps-grid">
          <div className="step">
            <h3>1️⃣ Choose Food</h3>
            <p>Select from wide variety of dishes</p>
          </div>

          <div className="step">
            <h3>2️⃣ Add to Cart</h3>
            <p>Add your favorite meals easily</p>
          </div>

          <div className="step">
            <h3>3️⃣ Fast Delivery</h3>
            <p>Get food delivered to your doorstep</p>
          </div>
        </div>
      </section>


      <section className="testimonial">
        <h2>What Our Customers Say 💬</h2>

        <div className="testimonial-box">
          <p>
            "Amazing food quality and super fast delivery! Highly recommended."
          </p>
          <span>- Happy Customer 😊</span>
        </div>
      </section>

  
      <section className="app">
        <div>
          <h2>Get Our App 📱</h2>
          <p>Order faster and easier with our mobile app</p>
        </div>

        <button>Download Now</button>
      </section>


      <footer className="footer">
        <p>© 2026 Foodify. All rights reserved.</p>
      </footer>
    </div>
  );
}
