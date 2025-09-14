import { Router } from 'express';

import { getDashboardStats, getAllCows, getCowById, addOrUpdateCow } from '../controllers/cowController';

const router = Router();

// Define routes
router.get('/dashboard-stats', getDashboardStats);
router.get('/get-all-cows', getAllCows);
router.get('/get-cow-by-id', getCowById);
router.post('/add-or-update-cow', addOrUpdateCow);

export default router;