import React from 'react';
import { HashRouter as Router,Route,Routes } from 'react-router-dom';
import {Navigation,Footer,Home, About, Contact} from './components';
import './Style.css';


function App() {
  return (
      <Router>
      < Navigation/>
      <Routes>
            <Route path="/" exact component={() => <Home />} />
            <Route path="/about" exact component={() => <About />} />
            <Route path="/contact" exact component={() => <Contact />} />
      </Routes>
      <Footer/>
  
      </Router>
  );
}

export default App;
