// backend/src/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Quando o React fizer um POST para /api/auth/login, chama o controller
router.post('/login', authController.login);

module.exports = router;