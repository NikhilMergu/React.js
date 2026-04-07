import React from "react";
import Counter from "./components/Counter";
import ProductList from "./components/ProductList";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Our Products</h1>
      <Counter />
      <ProductList />
    </div>
  );
}

export default App;