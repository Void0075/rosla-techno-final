import Carbon from '../models/Carbon.js';

// ============= CREATE CARBON CALCULATION =============
// Saves a new carbon footprint calculation to database

export const createCalculation = async (req, res) => {
  try {
    const { total, data, breakdown } = req.body;

    // Validate that all required fields are provided
    if (!total || !data || !breakdown) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide total, data, and breakdown'
      });
    }

    // Create new calculation linked to authenticated user
    const calculation = await Carbon.create({
      user: req.user.id, // From protect middleware
      total,
      data,
      breakdown
    });

    res.status(201).json({
      status: 'success',
      data: { calculation }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

// ============= GET ALL CALCULATIONS =============
// Retrieves all carbon calculations for the authenticated user

export const getCalculations = async (req, res) => {
  try {
    // Find all calculations for this user, sorted by newest first
    const calculations = await Carbon.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      results: calculations.length,
      data: { calculations }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

// ============= DELETE CALCULATION =============
// Removes a specific carbon calculation from database

export const deleteCalculation = async (req, res) => {
  try {
    // Find calculation by ID
    const calculation = await Carbon.findById(req.params.id);

    // Check if calculation exists
    if (!calculation) {
      return res.status(404).json({
        status: 'error',
        message: 'Calculation not found'
      });
    }

    // Verify calculation belongs to authenticated user (authorization)
    if (calculation.user.toString() !== req.user.id) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this calculation'
      });
    }

    // Delete the calculation
    await Carbon.findByIdAndDelete(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'Calculation deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

