// src/services/api.js

const API_URL = 'http://localhost:8080';

const handleResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: response.statusText }));
    throw new Error(errorData.error || `Error: ${response.statusText}`);
  }
  const text = await response.text();
  return text ? JSON.parse(text) : {};
};

export const get = async (endpoint) => {
  const response = await fetch(`${API_URL}/${endpoint}`);
  return handleResponse(response);
};

export const post = async (endpoint, data) => {
  const response = await fetch(`${API_URL}/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
};

export const put = async (endpoint, data) => {
  const response = await fetch(`${API_URL}/${endpoint}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
};

export const remove = async (endpoint) => {
  const response = await fetch(`${API_URL}/${endpoint}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};