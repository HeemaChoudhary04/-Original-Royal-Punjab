const express = require('express');
const router = express.Router();
const { createContact, getContacts, getMessagesCompat } = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/contact
router.post('/', createContact);

// @route   GET /api/contact
router.get('/', protect, getContacts);

// Compatibility route for /api/messages
router.get('/messages-compat', getMessagesCompat);

module.exports = router;
