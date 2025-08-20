import React from 'react';
import Form from '../common/Form';

const ClientForm = ({ onSubmit, initialData }) => {
  const clientFields = [
    { name: 'nombre', label: 'Nombre', type: 'text', required: true },
    { name: 'ciudad', label: 'Ciudad', type: 'text', required: true },
    { name: 'motivo', label: 'Motivo de la carta', type: 'text', required: true },
    { name: 'contacto', label: 'Contacto', type: 'text', required: true }
  ];

  return (
    <div className="client-form">
      <h2>{initialData ? 'Editar Cliente' : 'Crear Nuevo Cliente'}</h2>
      <Form fields={clientFields} onSubmit={onSubmit} initialData={initialData} />
    </div>
  );
};

export default ClientForm;