import React from "react";
import ProductCard from "./components/ProductCard";

function App() {
  const product = {
    name: "Wireless Headphones",
    price: 99.99,
    description: "High-quality sound with noise cancellation.",
    image: "/headphones.jpg"
  };

  return (
    <div>
      <h1>Our Products</h1>
      <ProductCard
        name={product.name}
        price={product.price}
        description={product.description}
        image={product.image}
      />
    </div>
  );
}

export default App;