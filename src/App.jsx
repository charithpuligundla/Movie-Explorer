import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Home from './home';
import Favorites from './favorites';

function App() {
  return (
    <div className='outer-div'>
      <nav>
        <Link to='/home' className='home'>Home</Link>
        <Link to='/favorites' className='favorites'>Favorites</Link>
      </nav>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/favorites" element={<Favorites/>}/>
      </Routes>
    </div>
  );
}

export default App;
