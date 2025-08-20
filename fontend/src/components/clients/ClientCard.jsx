import React from 'react';

const ClientCard = ({ client, onViewDetail }) => {
  return (
    <div className="client-card">
      <h3>{client.nombre}</h3>
      <p>Ciudad: {client.ciudad}</p>
      <button onClick={() => onViewDetail(client.id)}>Ver Detalles</button>
    </div>
  );
};

export default ClientCard;