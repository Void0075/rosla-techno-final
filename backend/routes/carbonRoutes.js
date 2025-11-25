import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  createCalculation,
  getCalculations,
  deleteCalculation
} from '../controllers/carbonController.js';

const router = express.Router();

// ============= CARBON CALCULATION ROUTES =============
// All routes require JWT authentication

// Apply protect middleware to all routes in this router
router.use(protect);

// Route: /api/carbon
router.route('/')
  .get(getCalculations)       // GET - Retrieve all user's calculations
  .post(createCalculation);   // POST - Create new calculation

// Route: /api/carbon/:id
router.route('/:id')
  .delete(deleteCalculation); // DELETE - Remove specific calculation

export default router;

