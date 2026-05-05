import React, { useEffect, useState } from "react";
import FoodCard from "../components/FoodCard";
import { fetchFoods } from "../api/foodApi";
import "./food.css";

export default function Food() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getFoods = async () => {
      try {
        const data = await fetchFoods();

  
        const formatted = data.map((item) => ({
          id: item.idMeal,
          name: item.strMeal,
          price: Math.floor(Math.random() * 200) + 100, // fake price
          image: item.strMealThumb,
        }));

        setFoods(formatted);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getFoods();
  }, []);

  if (loading) return <h2>Loading foods...</h2>;

  return (
    <div className="food-page">
      <h2 className="title">Explore Foods 🍽</h2>

      <div className="grid">
        {foods.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </div>
  );
}
