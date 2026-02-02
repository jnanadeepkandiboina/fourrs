import http from './apiService';

const notifyPaymentSuccess = async (sessionId) => {
  const response = await http.post('/payment/success', { sessionId });
  return response.data;
};

export const paymentService = {
  notifyPaymentSuccess,
};
