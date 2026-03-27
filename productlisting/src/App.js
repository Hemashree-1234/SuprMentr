import React, { useState } from "react";
import "./App.css";

// import images (.jpeg)
import tshirt from "./images/tshirt.jpeg";
import jeans from "./images/jeans.jpeg";
import phone from "./images/phone.jpeg";
import headphones from "./images/headphones.jpeg";
import shoes from "./images/shoes.jpeg";
import sandals from "./images/sandals.jpeg";

function App() {
  const [category, setCategory] = useState("All");

  const products = [
    { id: 1, name: "T-Shirt", price: 500, category: "Clothing", image: tshirt },
    { id: 2, name: "Jeans", price: 1200, category: "Clothing", image: jeans },
    { id: 3, name: "Phone", price: 15000, category: "Electronics", image: phone },
    { id: 4, name: "Headphones", price: 2000, category: "Electronics", image: headphones },
    { id: 5, name: "Shoes", price: 2500, category: "Footwear", image: shoes },
    { id: 6, name: "Sandals", price: 800, category: "Footwear", image: sandals },
  ];

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div className="container">
      <h1>🛍 Product Listing</h1>

      <div className="filters">
        <button onClick={() => setCategory("All")}>All</button>
        <button onClick={() => setCategory("Clothing")}>Clothing</button>
        <button onClick={() => setCategory("Electronics")}>Electronics</button>
        <button onClick={() => setCategory("Footwear")}>Footwear</button>
      </div>

      <div className="products">
        {filteredProducts.map((product) => (
          <div className="card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;