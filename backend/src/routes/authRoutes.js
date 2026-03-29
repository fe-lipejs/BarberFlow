// backend/src/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');


router.post('/login', authController.login);

// NOVA: Rota de Cadastro de Barbearia
router.post('/register', authController.register);

module.exports = router;