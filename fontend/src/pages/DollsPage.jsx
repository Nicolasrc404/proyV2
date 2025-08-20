// pages/DollsPage.jsx

import React, { useState, useEffect } from 'react';
import DollList from '../components/dolls/DollList';
import DollDetail from '../components/dolls/DollDetail';
import DollForm from '../components/dolls/DollForm';

import { getDolls, getDollById, createDoll, updateDoll, deleteDoll } from '../services/dollsService';
import { getLetters } from '../services/lettersService';
import { getClients } from '../services/clientsService';

const DollsPage = () => {
  const [dolls, setDolls] = useState([]);
  const [selectedDoll, setSelectedDoll] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [formData, setFormData] = useState(null);
  const [dollStats, setDollStats] = useState(null);

  const fetchData = async () => {
    try {
      const allDolls = await getDolls();
      setDolls(allDolls);
    } catch (error) {
      alert('Error al cargar las dolls: ' + error.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleViewDetail = async (id) => {
    try {
      let doll = await getDollById(id);
      const allLetters = await getLetters();
      const allClients = await getClients();
      const lettersByDoll = allLetters.filter(letter => letter.id_doll === doll.id);

      const totalLettersWritten = lettersByDoll.length;
      const pendingLetters = lettersByDoll.filter(letter => letter.estado === 'borrador' || letter.estado === 'revisado').length;
      const uniqueClients = [...new Set(lettersByDoll.map(letter => letter.id_cliente))].length;

      if (pendingLetters >= 5 && doll.estado !== 'inactivo') {
        const updatedDoll = { ...doll, estado: 'inactivo' };
        await updateDoll(doll.id, updatedDoll);
        await fetchData();
        doll = updatedDoll;
      } else if (pendingLetters <= 4 && doll.estado !== 'activo') {
        const updatedDoll = { ...doll, estado: 'activo' };
        await updateDoll(doll.id, updatedDoll);
        await fetchData();
        doll = updatedDoll;
      }

      setDollStats({
        totalLettersWritten,
        pendingLetters,
        uniqueClients
      });

      setSelectedDoll(doll);
      setIsFormVisible(false);
    } catch (error) {
      alert('Error al ver el detalle de la doll: ' + error.message);
    }
  };

  const handleCreate = () => {
    setFormData({});
    setIsFormVisible(true);
    setSelectedDoll(null);
  };

  const handleEdit = async (id) => {
    try {
      const dollToEdit = await getDollById(id);
      setFormData(dollToEdit);
      setIsFormVisible(true);
      setSelectedDoll(null);
    } catch (error) {
      alert('Error al cargar la doll para editar: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDoll(id);
      await fetchData();
      setSelectedDoll(null);
    } catch (error) {
      alert('Error al eliminar la doll: ' + error.message);
    }
  };

  const handleSubmit = async (data) => {
    try {
      // Conversión de edad de string a int
      const dollData = { ...data, edad: parseInt(data.edad, 10) };

      if (dollData.id) {
        await updateDoll(dollData.id, dollData);
      } else {
        await createDoll(dollData);
      }
      await fetchData();
      setIsFormVisible(false);
    } catch (error) {
      alert('Error al guardar la doll: ' + error.message);
    }
  };

  return (
    <div className="dolls-page">
      {selectedDoll ? (
        <DollDetail
          doll={selectedDoll}
          stats={dollStats}
          onEdit={() => handleEdit(selectedDoll.id)}
          onDelete={() => handleDelete(selectedDoll.id)}
        />
      ) : isFormVisible ? (
        <DollForm onSubmit={handleSubmit} initialData={formData} />
      ) : (
        <DollList dolls={dolls} onViewDetail={handleViewDetail} onAdd={handleCreate} />
      )}
    </div>
  );
};

export default DollsPage;