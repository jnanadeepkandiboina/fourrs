import http from './apiService';

const notifyPaymentSuccess = async (sessionId) => {
  const response = await http.post('/payment/success', { sessionId });
  return response.data;
};

export const paymentService = {
    // STEP 5 – Create Razorpay order
    createOrder(sessionId, amount) {
      return http.post("/payment/create-order", {
        sessionId,
        amount
      }).then(res => res.data);
    },

    // STEP 7 – Verify Razorpay payment
    verifyPayment(payload) {
      return http.post("/payment/verify", payload)
        .then(res => res.data);
    },

    notifyPaymentSuccess,
};
