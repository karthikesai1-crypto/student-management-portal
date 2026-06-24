import React from 'react';
import { useState } from 'react';
import { Routes, Route, Link } from "react-router-dom";
import Home from './pages/Home';
import Students from './pages/Students';
import AddStudents from './pages/AddStudents';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <nav className='top-navbar'>
        <div className="nav-left">
          <button className="burger" onClick={() => setIsOpen(!isOpen)}> ☰ </button>
        </div>
        <div className="nav-center">
          <p className='nav-text'>Manage Students Easily</p>
        </div>
        <div className="nav-right"></div>
      </nav>

     
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
      
        <button className="close-btn" onClick={() => setIsOpen(false)}>×</button>
        <h3 className='menu'>Menu Pages</h3>
        <ul className='nav-links'>
        
          <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/students" onClick={() => setIsOpen(false)}>View Students</Link></li>
          <li><Link to="/AddStudents" onClick={() => setIsOpen(false)}>Add Student</Link></li>
        </ul>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/AddStudents" element={<AddStudents />} />
      </Routes>
    </div>
  );
}

export default App;
