import React from 'react';

const DollCard = ({ doll, onViewDetail }) => {
  return (
    <div className="doll-card">
      <h3>{doll.nombre}</h3>
      <p>Edad: {doll.edad}</p>
      <p>Estado: {doll.estado}</p>
      <button onClick={() => onViewDetail(doll.id)}>Ver Detalles</button>
    </div>
  );
};

export default DollCard;