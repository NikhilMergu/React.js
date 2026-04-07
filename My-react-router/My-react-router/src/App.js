import React from 'react';
import { HashRouter as Router, Route, Routes } from 'react-router-dom';
import { Navigation, Footer, Home, About, Contact } from './components';
import './style.css';

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;