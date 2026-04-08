// src/routes/v1/index.js
import express from 'express';
import noteRoutes from './noteRoutes.js';

const router = express.Router();

router.use('/notes', noteRoutes);

export default router;