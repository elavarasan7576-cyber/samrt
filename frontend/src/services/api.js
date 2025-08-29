import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:5000/api', // Adjust if your backend runs on a different port
});

export default api;
