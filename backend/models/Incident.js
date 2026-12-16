const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Incident title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    serviceName: {
      type: String,
      required: [true, 'Affected service name is required'],
      trim: true,
      maxlength: [80, 'Service name cannot exceed 80 characters'],
    },
    severity: {
      type: String,
      enum: {
        values: ['Low', 'Medium', 'High', 'Critical'],
        message: '{VALUE} is not a valid severity level',
      },
      default: 'Medium',
    },
    status: {
      type: String,
      enum: {
        values: ['Investigating', 'Identified', 'Resolved'],
        message: '{VALUE} is not a valid status',
      },
      default: 'Investigating',
    },
    description: {
      type: String,
      required: [true, 'Incident description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Incident', incidentSchema);
