const express = require('express');
const router = express.Router();
const { subscribeNewsletter } = require('../controllers/newsletterController');

// @route   POST /api/newsletter
router.post('/', subscribeNewsletter);

module.exports = router;
