import React from 'react';

const LetterCard = ({ letter, onViewDetail }) => {
  return (
    <div className="letter-card">
      <h3>Carta para: {letter.cliente}</h3>
      <p>Asignada a: {letter.dollAsignada}</p>
      <p>Fecha: {letter.fecha}</p>
      <p>Estado: {letter.estado}</p>
      <button onClick={() => onViewDetail(letter.id)}>Ver Detalles</button>
    </div>
  );
};

export default LetterCard;