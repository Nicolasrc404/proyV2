// src/services/clientsService.js

import * as api from './api';

const mapToFrontendClient = (client) => ({
  ...client,
  id: client.id_cliente
});

export const getClients = async () => {
  const clients = await api.get('clientes');
  return clients.map(mapToFrontendClient);
};

export const getClientById = async (id) => {
  const client = await api.get(`clientes/${id}`);
  return mapToFrontendClient(client);
};

export const createClient = async (newClient) => {
  return api.post('clientes', newClient);
};

export const updateClient = async (id, updatedClient) => {
  return api.put(`clientes/${id}`, updatedClient);
};

export const deleteClient = async (id) => {
  await api.remove(`clientes/${id}`);
};