// backend/src/routes/staffRoutes.js
const express = require('express');
const router = express.Router();
const staffController = require('../controllers/staffController');
const authMiddleware = require('../middlewares/authMiddleware');

// Listar equipe (GET)
router.get('/', authMiddleware, staffController.list);

// CRIAR BARBEIRO (POST) -> É aqui que o 404 costuma morar!
router.post('/', authMiddleware, staffController.create);

// Atualizar horas (PUT)
router.put('/:id/hours', authMiddleware, staffController.updateHours);

router.delete('/:id', authMiddleware, staffController.deleteStaff);

module.exports = router;