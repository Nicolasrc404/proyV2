// components/letters/LetterList.jsx

import React from 'react';
import LetterCard from './LetterCard';
// Ya no necesitas 'Link' de 'react-router-dom'
// import { Link } from 'react-router-dom';

const LetterList = ({ letters, onViewDetail, onAdd }) => {
  return (
    <div className="letter-list">
      <h2>Listado de Cartas</h2>
      <button onClick={onAdd}>Crear Nueva Carta</button> {/* <-- Cambiado a un botón */}
      <div className="letters-container">
        {letters.map(letter => (
          <LetterCard key={letter.id} letter={letter} onViewDetail={onViewDetail} />
        ))}
      </div>
    </div>
  );
};

export default LetterList;