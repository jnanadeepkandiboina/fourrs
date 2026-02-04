import express from 'express';
import {
  getAllMessages,
  markAsRead,
} from './admin.controller.js';

const router = express.Router();

router.get('/messages', getAllMessages);
router.patch('/messages/:id/read', markAsRead);

export default router;
