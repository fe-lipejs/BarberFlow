// frontend/src/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // O endereço do nosso "garçom" Node.js
});

export default api;