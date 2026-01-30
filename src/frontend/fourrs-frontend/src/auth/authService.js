import http from '../api/http';

const signup = async (username, email, password) => {
  const response = await http.post('/auth/signup', {
    username,
    email,
    password,
  });
  return response.data;
};

const login = async (email, password) => {
  const response = await http.post('/auth/login', {
    email,
    password,
  });
  return response.data;
};

const verifyOtp = async (email, otp) => {
  const response = await http.post('/auth/verify-otp', {
    email,
    otp,
  });
  return response.data;
};

export const authService = {
  signup,
  login,
  verifyOtp,
};