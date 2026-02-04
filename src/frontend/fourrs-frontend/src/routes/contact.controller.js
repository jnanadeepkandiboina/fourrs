import pool from './config/db.js';
import transporter from './config/mail.js';

export const handleContact = async (req, res) => {
  console.log('Handling contact request:', req.body);
  const client = await pool.connect();

  try {
    const { name, email, phone, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Invalid input' });
    }

    await client.query('BEGIN');
    console.log('Transaction started');

    // 1️⃣ Store in DB
    const insertQuery = `
      INSERT INTO contact_messages (name, email, phone, message)
      VALUES ($1, $2, $3, $4)
      RETURNING id
    `;

    const result = await client.query(insertQuery, [
      name,
      email,
      phone,
      message,
    ]);
    console.log('DB Insert result:', result.rows[0]);

    // 2️⃣ Send email
    await transporter.sendMail({
      from: `"Donate 4rs Contact" <${process.env.MAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: 'New Contact Message – Donate 4rs',
      text: `From: ${name}\nEmail: ${email}\n\n${message}`,
    });
    console.log('Email sent');

    await client.query('COMMIT');
    console.log('Transaction committed');

    return res.status(200).json({ message: 'Message received' });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Error handling contact:', err);
    return res.status(500).json({ error: 'Server error' });
  } finally {
    client.release();
  }
};
