// components/dolls/DollForm.jsx

import React from 'react';
import Form from '../common/Form';

const DollForm = ({ onSubmit, initialData }) => {
  const dollFields = [
    { name: 'nombre', label: 'Nombre', type: 'text', required: true },
    { name: 'edad', label: 'Edad', type: 'number', required: true },
    {
      name: 'estado',
      label: 'Estado',
      type: 'select', // Cambiamos a 'select'
      options: [ // Añadimos las opciones
        { value: 'activo', label: 'Activo' },
        { value: 'inactivo', label: 'Inactivo' }
      ],
      required: true
    }
  ];

  return (
    <div className="doll-form">
      <h2>{initialData ? 'Editar Doll' : 'Crear Nueva Doll'}</h2>
      <Form fields={dollFields} onSubmit={onSubmit} initialData={initialData} />
    </div>
  );
};

export default DollForm;