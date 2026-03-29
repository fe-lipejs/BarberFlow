// backend/src/routes/serviceRoutes.js
const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController');
const authMiddleware = require('../middlewares/authMiddleware');
const upload = require('../config/multer'); // Chamando o Multer!

// Rota Pública
router.get('/shop/:shopId', serviceController.listByShop);

// Rotas Protegidas
router.get('/', authMiddleware, serviceController.listByShop); 

// ATUALIZADO: Agora o POST e o PUT aceitam uma imagem chamada 'image'
router.post('/', authMiddleware, upload.single('image'), serviceController.create);
router.put('/:id', authMiddleware, upload.single('image'), serviceController.update);

router.delete('/:id', authMiddleware, serviceController.delete);

module.exports = router;