import mongoose from 'mongoose';

// ============= CARBON SCHEMA =============
// Stores carbon footprint calculations for each user

const carbonSchema = new mongoose.Schema({
  // Reference to the user who created this calculation
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // Total carbon footprint in kg CO₂e
  total: {
    type: Number,
    required: [true, 'Total carbon footprint is required']
  },
  // Raw input values from calculator
  data: {
    electricity: {
      type: Number,
      default: 0
    },
    naturalGas: {
      type: Number,
      default: 0
    },
    transportation: {
      type: Number,
      default: 0
    },
    waste: {
      type: Number,
      default: 0
    }
  },
  // Calculated carbon emissions per category in kg CO₂e
  breakdown: {
    electricity: {
      type: Number,
      default: 0
    },
    naturalGas: {
      type: Number,
      default: 0
    },
    transportation: {
      type: Number,
      default: 0
    },
    waste: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true // Automatically add createdAt and updatedAt fields
});

// ============= INDEXES =============

// Create index for faster user-specific queries, sorted by date (newest first)
carbonSchema.index({ user: 1, createdAt: -1 });

// Export Carbon model
export default mongoose.model('Carbon', carbonSchema);

