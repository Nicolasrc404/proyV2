import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ClientDetail = ({ client, onEdit, onDelete }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Aquí se podría cargar el detalle del cliente usando el id desde una API
  // const client = someService.getClientById(id);

  if (!client) {
    return <div>Cargando detalles del Cliente...</div>;
  }

  return (
    <div className="client-detail">
      <h2>Detalles del Cliente: {client.nombre}</h2>
      <p><strong>Ciudad:</strong> {client.ciudad}</p>
      <p><strong>Motivo de la Carta:</strong> {client.motivo}</p>
      <p><strong>Contacto:</strong> {client.contacto}</p>

      <div className="actions">
        <button onClick={() => onEdit(client.id)}>Editar</button>
        <button onClick={() => onDelete(client.id)}>Eliminar</button>
        <button onClick={() => navigate('/clients')}>Volver al listado</button>
      </div>
    </div>
  );
};

export default ClientDetail;