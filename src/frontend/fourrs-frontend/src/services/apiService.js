import axios from 'axios';

const http = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

// JWT interceptor has been removed.

export default http;
