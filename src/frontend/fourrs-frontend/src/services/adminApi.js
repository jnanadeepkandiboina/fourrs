import apiService from './apiService';

export const fetchMessages = async () => {
  try {
    const response = await apiService.get('/api/contact');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch messages:', error);
    throw error;
  }
};

export const markMessageAsRead = async (id) => {
  try {
    const response = await apiService.put(`/api/contact/${id}/read`);
    return response.data;
  } catch (error) {
    console.error(`Failed to mark message ${id} as read:`, error);
    throw error;
  }
};

export const markMessageAsUnread = async (id) => {
  try {
    const response = await apiService.put(`/api/contact/${id}/unread`);
    return response.data;
  } catch (error) {
    console.error(`Failed to mark message ${id} as unread:`, error);
    throw error;
  }
};
