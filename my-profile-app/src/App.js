import React from "react";
import Navbar from "./components/Navbar";
import ProfileCard from "./components/Profilecard";

function App() {
  return (
    <div>
      <Navbar />
      <div className="container">
        <ProfileCard 
          name="Nikhil Mergu" 
          title="Software Developer" 
          image="https://via.placeholder.com/150" 
        />
      </div>
    </div>
  );
}

export default App;