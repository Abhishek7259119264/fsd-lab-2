import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';

const activeStyle = ({ isActive }) => ({
  color: isActive ? '#fff' : '#cbd5e1',
  borderBottom: isActive ? '2px solid #38bdf8' : 'none'
});

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/" style={activeStyle} end>
          Home
        </NavLink>
        <NavLink to="/about" style={activeStyle}>
          About
        </NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
