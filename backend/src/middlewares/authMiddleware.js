// backend/src/middlewares/authMiddleware.js
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'Acesso negado.' });

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Injeta os dados no request para o próximo controller usar
    req.user = {
      id: decoded.id,
      shopId: decoded.shopId,
      role: decoded.role
    };
    
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Sessão expirada ou inválida.' });
  }
};