import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export const fetchIncidents = async (filters = {}) => {
  const params = {};
  if (filters.status && filters.status !== 'All') params.status = filters.status;
  if (filters.severity && filters.severity !== 'All') params.severity = filters.severity;
  if (filters.search && filters.search.trim()) params.search = filters.search.trim();

  const { data } = await API.get('/incidents', { params });
  return data;
};

export const createIncident = async (payload) => {
  const { data } = await API.post('/incidents', payload);
  return data;
};

export const updateIncidentStatus = async (id, status) => {
  const { data } = await API.patch(`/incidents/${id}`, { status });
  return data;
};

export const deleteIncident = async (id) => {
  const { data } = await API.delete(`/incidents/${id}`);
  return data;
};
