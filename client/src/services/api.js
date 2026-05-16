import axios from 'axios';

// This automatically reads your .env file or falls back to localhost if not found
const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
});

export default API;