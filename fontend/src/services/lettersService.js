// src/services/lettersService.js

import * as api from './api';

export const getLetters = async () => {
  const letters = await api.get('cartas');
  return letters.map(letter => ({ ...letter, id: letter.id_carta }));
};

export const getLetterById = async (id) => {
  const letter = await api.get(`cartas/${id}`);
  return { ...letter, id: letter.id_carta };
};

export const createLetter = async (newLetter) => {
  return api.post('cartas', newLetter);
};

export const updateLetter = async (id, updatedLetter) => {
  return api.put(`cartas/${id}`, updatedLetter);
};

export const deleteLetter = async (id) => {
  await api.remove(`cartas/${id}`);
};