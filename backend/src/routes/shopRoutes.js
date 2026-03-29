// backend/src/routes/shopRoutes.js
const express = require('express');
const router = express.Router();
const upload = require('../config/multer');
const shopController = require('../controllers/shopController');
const authMiddleware = require('../middlewares/authMiddleware'); // Importe o segurança!

router.post('/upload-logo', upload.single('logo'), shopController.uploadLogo);

// NOVA ROTA: Salvar horários (Exige o Token do Admin)
router.put('/settings', authMiddleware, shopController.updateSettings);
router.get('/settings', authMiddleware, shopController.getSettings);

// Rota pública para o cliente (NÃO precisa de authMiddleware)
router.get('/settings/public/:slug', shopController.getPublicShop);

module.exports = router;