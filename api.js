import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
});

export const submitEdges = async (edges) => {
  const response = await api.post('/bfhl', { edges });
  return response.data;
};
