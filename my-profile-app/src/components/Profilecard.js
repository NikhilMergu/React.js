import React from "react";
import "./styles.css";

function ProfileCard({ name, title, image }) {
  return (
    <div className="profile-card">
      <img src={image} alt={name} className="profile-img" />
      <h3>{name}</h3>
      <p>{title}</p>
      <button className="btn">Follow</button>
    </div>
  );
}

export default ProfileCard;