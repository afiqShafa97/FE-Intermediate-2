import axios from 'axios';

const baseURL = import.meta.env.VITE_MOCKAPI_BASE_URL;

export const httpClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const hasApiBaseUrl = Boolean(baseURL);
