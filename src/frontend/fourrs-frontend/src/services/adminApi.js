const API_BASE = '/api/admin';

export const fetchMessages = async () => {
  const res = await fetch(`${API_BASE}/messages`);
  if (!res.ok) throw new Error('Failed to fetch messages');
  return res.json();
};

export const markMessageAsRead = async (id) => {
  const res = await fetch(`${API_BASE}/messages/${id}/read`, {
    method: 'PATCH',
  });
  if (!res.ok) throw new Error('Failed to update message');
  return res.json();
};
