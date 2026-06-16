const express = require('express');
const router = express.Router();
const {
  getAllContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
} = require('../controllers/taskController');

// Validation middleware
const { body, validationResult } = require('express-validator');

const validateContact = [
  body('firstName').notEmpty().withMessage('First name is required').trim(),
  body('lastName').notEmpty().withMessage('Last name is required').trim(),
  body('title').notEmpty().withMessage('Title is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('streetNr').notEmpty().withMessage('Street and number is required'),
  body('zipCode').notEmpty().withMessage('Zip code is required'),
  body('place').notEmpty().withMessage('Place/City is required'),
  body('country').notEmpty().withMessage('Country is required'),
  body('phoneNumber').notEmpty().withMessage('Phone number is required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const error = new Error('Validation failed');
      error.statusCode = 422;
      error.errors = errors.array();
      return next(error);
    }
    next();
  },
];

router.route('/').get(getAllContacts).post(validateContact, createContact);
router.route('/:id').get(getContact).put(validateContact, updateContact).delete(deleteContact);

module.exports = router;
