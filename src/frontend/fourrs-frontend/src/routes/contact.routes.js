import express from 'express';
const router = express.Router();

import { handleContact } from './contact.controller.js';

router.post('/', handleContact);

export default router;
