// pages/LettersPage.jsx

import React, { useState, useEffect } from 'react';
import LetterList from '../components/letters/LetterList';
import LetterDetail from '../components/letters/LetterDetail';
import LetterForm from '../components/letters/LetterForm';

import { getLetters, getLetterById, createLetter, updateLetter, deleteLetter } from '../services/lettersService';
import { getDolls } from '../services/dollsService';
import { getClients } from '../services/clientsService';

const LettersPage = () => {
  const [letters, setLetters] = useState([]);
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [formData, setFormData] = useState(null);
  const [availableDolls, setAvailableDolls] = useState([]);

  const fetchData = async () => {
    try {
      const allLetters = await getLetters();
      const allDolls = await getDolls();
      const dolls = allDolls.filter(d => {
        const pendingLetters = allLetters.filter(l => l.id_doll === d.id && (l.estado === 'borrador' || l.estado === 'revisado')).length;
        return d.estado === 'activo' && pendingLetters < 5;
      });
      setLetters(allLetters);
      setAvailableDolls(dolls);
    } catch (error) {
      alert('Error al cargar datos: ' + error.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleViewDetail = async (id) => {
    try {
      const letter = await getLetterById(id);
      const doll = availableDolls.find(d => d.id === letter.id_doll);
      const client = await getClients().then(clients => clients.find(c => c.id === letter.id_cliente));

      const detailedLetter = {
        ...letter,
        dollAsignada: doll ? doll.nombre : 'Sin asignar',
        cliente: client ? client.nombre : 'Sin asignar',
      };
      setSelectedLetter(detailedLetter);
      setIsFormVisible(false);
    } catch (error) {
      alert('Error al ver el detalle de la carta: ' + error.message);
    }
  };

  const handleCreate = () => {
    const initialDoll = availableDolls.length > 0 ? availableDolls[0].id : null;
    setFormData({ estado: 'borrador', fecha: new Date().toISOString().split('T')[0], id_doll: initialDoll });
    setIsFormVisible(true);
    setSelectedLetter(null);
  };

  const handleEdit = async (id) => {
    try {
      const letterToEdit = await getLetterById(id);
      setFormData({
        ...letterToEdit,
        fecha: new Date(letterToEdit.fecha).toISOString().split('T')[0],
      });
      setIsFormVisible(true);
      setSelectedLetter(null);
    } catch (error) {
      alert('Error al cargar la carta para editar: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      const letterToDelete = await getLetterById(id);
      if (letterToDelete.estado === 'borrador') {
        await deleteLetter(id);
        await fetchData();
        setSelectedLetter(null);
      } else {
        alert('Solo se pueden eliminar cartas en estado borrador.');
      }
    } catch (error) {
      alert('Error al eliminar la carta: ' + error.message);
    }
  };

  const handleSubmit = async (data) => {
    try {
      if (data.id) {
        await updateLetter(data.id, data);
      } else {
        await createLetter(data);
      }
      await fetchData();
      setIsFormVisible(false);
    } catch (error) {
      alert('Error al guardar la carta: ' + error.message);
    }
  };

  const handleBack = () => {
    setSelectedLetter(null);
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const updatedLetter = { ...selectedLetter, estado: newStatus };
      await updateLetter(id, updatedLetter);
      await fetchData();
      setSelectedLetter(updatedLetter);
    } catch (error) {
      alert('Error al actualizar el estado: ' + error.message);
    }
  };

  return (
    <div className="letters-page">
      {selectedLetter ? (
        <LetterDetail
          letter={selectedLetter}
          onEdit={() => handleEdit(selectedLetter.id)}
          onDelete={() => handleDelete(selectedLetter.id)}
          onBack={handleBack}
          onStatusChange={handleUpdateStatus}
        />
      ) : isFormVisible ? (
        <LetterForm onSubmit={handleSubmit} initialData={formData} availableDolls={availableDolls} />
      ) : (
        <LetterList letters={letters} onViewDetail={handleViewDetail} onAdd={handleCreate} />
      )}
    </div>
  );
};

export default LettersPage;