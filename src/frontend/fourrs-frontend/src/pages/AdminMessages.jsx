import React, { useEffect, useState } from 'react';
import { fetchMessages, markMessageAsRead, markMessageAsUnread } from '../services/adminApi';
import '../styles/AdminMessages.css';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMessages = async () => {
    try {
      setLoading(true);
      const data = await fetchMessages();
      setMessages(data);
    } catch (err) {
      setError('Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await markMessageAsRead(id);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === id ? { ...msg, status: 'read' } : msg
        )
      );
    } catch (err) {
      alert('Failed to update message');
    }
  };

  const handleMarkUnread = async (id) => {
    try {
      await markMessageAsUnread(id);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === id ? { ...msg, status: 'unread' } : msg
        )
      );
    } catch (err) {
      alert('Failed to update message');
    }
  };

  if (loading) return <p className="status">Loading messages…</p>;
  if (error) return <p className="status error">{error}</p>;

  return (
    <div className="admin-container">
      <h2>Contact Messages</h2>

      <table className="messages-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Message</th>
            <th>Status</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {messages.length === 0 ? (
            <tr>
              <td colSpan="6" className="empty">
                No messages found
              </td>
            </tr>
          ) : (
            messages.map((msg) => (
              <tr
                key={msg.id}
                className={msg.status === 'unread' ? 'unread' : ''}
              >
                <td>{msg.name}</td>
                <td>{msg.email}</td>
                <td className="message-cell">{msg.message}</td>
                <td>
                  <span className={`status-badge ${msg.status}`}>
                    {msg.status}
                  </span>
                </td>
                <td>
                  {new Date(msg.createdAt).toLocaleString()}
                </td>
                <td>
                  {msg.status === 'unread' ? (
                    <button
                      className="btn-read"
                      onClick={() => handleMarkRead(msg.id)}
                    >
                      Mark Read
                    </button>
                  ) : (
                    <button
                      className="btn-unread"
                      onClick={() => handleMarkUnread(msg.id)}
                    >
                      Mark Unread
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminMessages;
