const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    // General Information
    title: {
      type: String,
      enum: ['Mr', 'Mrs', 'Ms', 'Dr', 'Prof', 'Other'],
      required: [true, 'Title is required'],
    },
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      trim: true,
      maxlength: [50, 'First name cannot exceed 50 characters'],
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      trim: true,
      maxlength: [50, 'Last name cannot exceed 50 characters'],
    },
    position: {
      type: String,
      enum: ['Manager', 'Developer', 'Designer', 'Analyst', 'Director', 'Other'],
      default: 'Other',
    },
    company: {
      type: String,
      trim: true,
      maxlength: [100, 'Company name cannot exceed 100 characters'],
    },
    businessArena: {
      type: String,
      trim: true,
    },
    employees: {
      type: String,
      enum: ['1-10', '11-50', '51-200', '201-500', '500+'],
    },

    // Contact Details
    streetNr: {
      type: String,
      required: [true, 'Street and number is required'],
      trim: true,
    },
    additionalInfo: {
      type: String,
      trim: true,
    },
    zipCode: {
      type: String,
      required: [true, 'Zip code is required'],
      trim: true,
    },
    place: {
      type: String,
      required: [true, 'Place/City is required'],
      trim: true,
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
      trim: true,
    },
    phoneCode: {
      type: String,
      default: '+1',
      trim: true,
    },
    phoneNumber: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    termsAccepted: {
      type: Boolean,
      required: [true, 'You must accept the Terms and Conditions'],
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Contact', contactSchema);
