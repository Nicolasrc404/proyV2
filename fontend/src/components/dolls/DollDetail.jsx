// components/dolls/DollDetail.jsx
import React from 'react';

const DollDetail = ({ doll, onEdit, onDelete, stats }) => {
  if (!doll) {
    return <div>Cargando detalles de la Doll...</div>;
  }

  return (
    <div className="doll-detail">
      <h2>Detalles de la Auto Memory Doll</h2>
      
      {/* Campos actualizados según tu struct Go */}
      <p><strong>ID:</strong> {doll.id_doll}</p>
      <p><strong>Nombre:</strong> {doll.nombre}</p>
      <p><strong>Edad:</strong> {doll.edad}</p>
      <p><strong>Estado:</strong> {doll.estado ? 'Activa' : 'Inactiva'}</p>
      <p><strong>Cartas Escritas:</strong> {doll.cartas_escritas}</p>
      
      {/* Estadísticas adicionales */}
      {stats && (
        <div className="doll-stats">
          <h3>Estadísticas de Trabajo</h3>
          <p><strong>Cartas Pendientes:</strong> {stats.pendingLetters || 0}</p>
          <p><strong>Clientes Distintos Atendidos:</strong> {stats.uniqueClients || 0}</p>
          <p><strong>Cartas Entregadas:</strong> {stats.deliveredLetters || 0}</p>
          <p><strong>Cartas en Proceso:</strong> {stats.inProcessLetters || 0}</p>
        </div>
      )}

      <div className="actions">
        <button onClick={() => onEdit(doll.id_doll)}>Editar</button>
        <button onClick={() => onDelete(doll.id_doll)} className="delete-btn">
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default DollDetail;