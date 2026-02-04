import pool from './config/db.js';

export const getAllMessages = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM contact_messages
       ORDER BY created_at DESC`
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
};

export const markAsRead = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(
      `UPDATE contact_messages SET status='read' WHERE id=$1`,
      [id]
    );

    res.json({ message: 'Marked as read' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update message' });
  }
};
