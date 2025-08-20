// components/clients/ClientList.jsx

import React from 'react';
import ClientCard from './ClientCard';

const ClientList = ({ clients, onViewDetail, onAdd, searchTerm, onSearchChange }) => {
  return (
    <div className="client-list">
      <h2>Listado de Clientes</h2>
      <div className="client-actions">
        <button onClick={onAdd}>Crear Nuevo Cliente</button>
        <input
          type="text"
          placeholder="Buscar por cliente o ciudad..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="clients-container">
        {/* Lógica para mostrar el mensaje si no hay resultados */}
        {clients.length === 0 && searchTerm !== '' ? (
          <p>No se encontraron clientes o ciudades.</p>
        ) : (
          clients.map(client => (
            <ClientCard key={client.id} client={client} onViewDetail={onViewDetail} />
          ))
        )}
      </div>
    </div>
  );
};

export default ClientList;