import React from "react";

function ProductCard({ name, price, description, image }) {
  return (
    <div style={styles.card}>
      <img src={image} alt={name} style={styles.image} />
      <h2 style={styles.title}>{name}</h2>
      <p style={styles.description}>{description}</p>
      <p style={styles.price}>${price}</p>
      <button style={styles.button}>Add to Cart</button>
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
  objectFit: "contain",  // fills box, crops edges
  borderRadius: "6px"
},
  
  title: {
    fontSize: "18px",
    margin: "10px 0"
  },
  description: {
    fontSize: "14px",
    color: "#555"
  },
  price: {
    fontWeight: "bold",
    margin: "8px 0"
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

export default ProductCard;