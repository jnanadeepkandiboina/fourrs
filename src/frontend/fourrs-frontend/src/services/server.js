import 'dotenv/config'; // Load environment variables
import express from 'express';
import cors from 'cors';

import contactRoutes from '../routes/contact.routes.js';
import adminRoutes from '../routes/admin.routes.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/', (req, res) => {
  res.send('API running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
