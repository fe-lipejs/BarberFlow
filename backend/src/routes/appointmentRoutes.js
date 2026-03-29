// backend/src/routes/appointmentRoutes.js
const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const authMiddleware = require('../middlewares/authMiddleware');

// Rota para o CLIENTE agendar (Não precisa de login, mas precisa do shopId)
router.post('/book', appointmentController.create);

// Rotas para o ADMIN/STAFF (Precisa de login)
router.get('/', authMiddleware, appointmentController.list);
router.post('/admin-add', authMiddleware, appointmentController.create);

module.exports = router;