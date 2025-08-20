// components/letters/LetterDetail.jsx

import React, { useState } from 'react';

const LetterDetail = ({ letter, onEdit, onDelete, onBack, onStatusChange }) => {
  const [selectedStatus, setSelectedStatus] = useState(letter.estado);

  const handleStatusChange = (e) => {
    setSelectedStatus(e.target.value);
  };

  const handleSaveStatus = () => {
    onStatusChange(letter.id, selectedStatus);
  };

  if (!letter) {
    return <div>Cargando detalles de la Carta...</div>;
  }

  return (
    <div className="letter-detail">
      <h2>Detalles de la Carta</h2>
      <p><strong>Cliente:</strong> {letter.cliente}</p>
      <p><strong>Doll Asignada:</strong> {letter.dollAsignada}</p>
      <p><strong>Fecha:</strong> {letter.fecha}</p>
      <p>
        <strong>Estado:</strong>
        <select value={selectedStatus} onChange={handleStatusChange}>
          <option value="borrador">Borrador</option>
          <option value="revisado">Revisado</option>
          <option value="enviado">Enviado</option>
        </select>
        <button onClick={handleSaveStatus}>Guardar Estado</button>
      </p>
      <p><strong>Contenido (Resumen):</strong> {letter.contenido}</p>

      <div className="actions">
        {letter.estado === 'borrador' && (
          <button onClick={() => onEdit(letter.id)}>Editar</button>
        )}
        {letter.estado === 'borrador' && (
          <button onClick={() => onDelete(letter.id)}>Eliminar</button>
        )}
        <button onClick={onBack}>Volver al listado</button>
      </div>
    </div>
  );
};

export default LetterDetail;