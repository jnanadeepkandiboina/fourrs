import http from './apiService';

const createDonation = async () => {
  const response = await http.post('/donations');
  return response.data;
};

export const donationService = {
  createDonation,
};
