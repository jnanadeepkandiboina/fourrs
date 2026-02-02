import http from './apiService';

const createSession = async (name, email, causes) => {
  const response = await http.post('/session/create', {
    name,
    email,
    causes,
  });
  return response.data;
};

const validateSession = async (sessionId) => {
  const response = await http.get(`/session/validate/${sessionId}`);
  return response.data;
};

export const sessionService = {
  createSession,
  validateSession,
};
