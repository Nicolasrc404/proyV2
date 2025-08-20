// src/services/dollsService.js

import * as api from './api';

const mapToFrontendDoll = (doll) => ({
  ...doll,
  id: doll.id_doll,
  estado: doll.estado ? 'activo' : 'inactivo',
  cartas_escritas: doll.cartas_escritas
});

const mapToBackendDoll = (doll) => ({
  ...doll,
  id_doll: doll.id,
  estado: doll.estado === 'activo'
});

export const getDolls = async () => {
  const dolls = await api.get('dolls');
  return dolls.map(mapToFrontendDoll);
};

export const getDollById = async (id) => {
  const doll = await api.get(`dolls/${id}`);
  return mapToFrontendDoll(doll);
};

export const createDoll = async (newDoll) => {
  const backendDoll = mapToBackendDoll(newDoll);
  return api.post('dolls', backendDoll);
};

export const updateDoll = async (id, updatedDoll) => {
  const backendDoll = mapToBackendDoll(updatedDoll);
  return api.put(`dolls/${id}`, backendDoll);
};

export const deleteDoll = async (id) => {
  await api.remove(`dolls/${id}`);
};