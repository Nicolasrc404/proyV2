// pages/ClientsPage.jsx

import React, { useState, useEffect } from 'react';
import ClientList from '../components/clients/ClientList';
import ClientDetail from '../components/clients/ClientDetail';
import ClientForm from '../components/clients/ClientForm';
import { getClients, getClientById, createClient, updateClient, deleteClient } from '../services/clientsService';

const ClientsPage = () => {
  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [formData, setFormData] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchClients = async () => {
    try {
      const allClients = await getClients();
      setClients(allClients);
      setFilteredClients(allClients);
    } catch (error) {
      alert('Error al cargar los clientes: ' + error.message);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleSearch = (term) => {
    setSearchTerm(term);
    const lowerCaseTerm = term.toLowerCase();
    const newFilteredClients = clients.filter(
      client =>
        client.nombre.toLowerCase().includes(lowerCaseTerm) ||
        client.ciudad.toLowerCase().includes(lowerCaseTerm)
    );
    setFilteredClients(newFilteredClients);
  };

  const handleViewDetail = async (id) => {
    try {
      const client = await getClientById(id);
      setSelectedClient(client);
      setIsFormVisible(false);
    } catch (error) {
      alert('Error al ver el detalle del cliente: ' + error.message);
    }
  };

  const handleCreate = () => {
    setFormData({});
    setIsFormVisible(true);
    setSelectedClient(null);
  };

  const handleEdit = async (id) => {
    try {
      const clientToEdit = await getClientById(id);
      setFormData(clientToEdit);
      setIsFormVisible(true);
      setSelectedClient(null);
    } catch (error) {
      alert('Error al cargar el cliente para editar: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteClient(id);
      await fetchClients();
      setSelectedClient(null);
    } catch (error) {
      alert('Error al eliminar el cliente: ' + error.message);
    }
  };

  const handleSubmit = async (data) => {
    try {
      if (data.id) {
        await updateClient(data.id, data);
      } else {
        await createClient(data);
      }
      await fetchClients();
      setIsFormVisible(false);
    } catch (error) {
      alert('Error al guardar el cliente: ' + error.message);
    }
  };

  return (
    <div className="clients-page">
      {selectedClient ? (
        <ClientDetail
          client={selectedClient}
          onEdit={() => handleEdit(selectedClient.id)}
          onDelete={() => handleDelete(selectedClient.id)}
        />
      ) : isFormVisible ? (
        <ClientForm onSubmit={handleSubmit} initialData={formData} />
      ) : (
        <ClientList
          clients={filteredClients}
          onViewDetail={handleViewDetail}
          onAdd={handleCreate}
          searchTerm={searchTerm}
          onSearchChange={handleSearch}
        />
      )}
    </div>
  );
};

export default ClientsPage;