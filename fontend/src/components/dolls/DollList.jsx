// components/dolls/DollList.jsx

import React from 'react';
import DollCard from './DollCard';
// Ya no necesitas 'Link'
// import { Link } from 'react-router-dom';

const DollList = ({ dolls, onViewDetail, onAdd }) => {
  return (
    <div className="doll-list">
      <h2>Listado de Auto Memory Dolls</h2>
      {/* Cambiado de Link a Button */}
      <button onClick={onAdd}>Crear Nueva Doll</button>
      <div className="dolls-container">
        {dolls.map(doll => (
          <DollCard key={doll.id} doll={doll} onViewDetail={onViewDetail} />
        ))}
      </div>
    </div>
  );
};

export default DollList;
