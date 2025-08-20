import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="app-nav">
      <ul>
        <li>
          <Link to="/">Inicio</Link>
        </li>
        <li>
          <Link to="/dolls">Dolls</Link>
        </li>
        <li>
          <Link to="/clients">Clientes</Link>
        </li>
        <li>
          <Link to="/letters">Cartas</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;