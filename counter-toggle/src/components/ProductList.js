import React from "react";

function ProductList() {
  const products = [
    {
      name: "Wireless Headphones",
      price: 99.99,
      description: "High-quality sound with noise cancellation.",
      image: "/images/headphones.jpg"
    },
    {
      name: "Smartphone",
      price: 499.99,
      description: "Latest model with high performance.",
      image: "/images/smartphone.jpg"
    },
    {
      name: "Laptop",
      price: 899.99,
      description: "Powerful laptop for work and play.",
      image: "/images/laptop.avif"
    }
  ];

  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      {products.map((p, index) => (
        <div key={index} style={styles.card}>
          <img src={p.image} alt={p.name} style={styles.image} />
          <h2>{p.name}</h2>
          <p>{p.description}</p>
          <p>${p.price}</p>
          <button style={styles.button}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "16px",
    width: "250px",
    textAlign: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
  },
  image: {
    width: "100%",
    height: "auto",
    objectFit: "contain"
  },
  button: {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "4px",
    cursor: "pointer"
  }
};

export default ProductList;