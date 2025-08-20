// components/letters/LetterForm.jsx

import React from 'react';
import Form from '../common/Form';

const LetterForm = ({ onSubmit, initialData, availableDolls }) => {
  const dollOptions = availableDolls.map(doll => ({
    value: doll.nombre,
    label: doll.nombre
  }));

  const letterFields = [
    { name: 'cliente', label: 'Cliente', type: 'text', required: true },
    {
      name: 'dollAsignada',
      label: 'Doll Asignada',
      type: 'select',
      options: dollOptions,
      required: true
    },
    { name: 'fecha', label: 'Fecha', type: 'date', required: true },
    {
      name: 'estado',
      label: 'Estado',
      type: 'select', // Cambiamos el tipo a 'select'
      options: [
        { value: 'borrador', label: 'Borrador' },
        { value: 'revisado', label: 'Revisado' },
        { value: 'enviado', label: 'Enviado' }
      ],
      required: true
    },
    { name: 'contenido', label: 'Contenido (Resumen)', type: 'textarea', required: true }
  ];

  return (
    <div className="letter-form">
      <h2>{initialData ? 'Editar Carta' : 'Crear Nueva Carta'}</h2>
      <Form fields={letterFields} onSubmit={onSubmit} initialData={initialData} />
    </div>
  );
};

export default LetterForm;