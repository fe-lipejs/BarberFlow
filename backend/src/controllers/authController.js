// backend/src/controllers/authController.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Busca o usuário e os dados da loja dele
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    
    if (users.length === 0) {
      return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
    }

    const user = users[0];

    // 2. Verifica a senha
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
    }

    // 3. Gera o Token com o DNA da loja (shopId)
    // Se o shopId for null, enviamos 0 ou 1 apenas para não quebrar o JWT
    const token = jwt.sign(
      { 
        id: user.id, 
        shopId: user.shop_id || 0, 
        role: user.role 
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // 4. Retorna os dados para o React salvar
    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        shop_id: user.shop_id
      }
    });

  } catch (error) {
    console.error('Erro no servidor durante o login:', error); // Isso aparece no seu terminal!
    res.status(500).json({ error: 'Erro interno no servidor.' });
  }
};


exports.register = async (req, res) => {
  const { shopName, ownerName, email, password } = req.body;

  try {
    // 1. Verifica se algum espertinho já está usando esse e-mail
    const [existingUsers] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
      return res.status(400).json({ error: 'Este e-mail já está cadastrado!' });
    }

    // 2. Criptografa a senha para ninguém ver
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Cria a Barbearia no banco de dados primeiro
    const [shopResult] = await pool.query(
      'INSERT INTO shop (name, bio, theme) VALUES (?, ?, ?)',
      [shopName, 'Nova barbearia na área. Agende seu horário!', 'obsidian']
    );
    
    // Pega o ID da loja que acabou de ser criada
    const newShopId = shopResult.insertId;

    // 4. Cria o usuário "Admin" dono dessa barbearia
    await pool.query(
      'INSERT INTO users (shop_id, name, email, password, role) VALUES (?, ?, ?, ?, ?)',
      [newShopId, ownerName, email, hashedPassword, 'admin']
    );

    res.status(201).json({ message: 'Barbearia cadastrada com sucesso! Você já pode fazer login.' });

  } catch (error) {
    console.error('Erro no cadastro:', error);
    res.status(500).json({ error: 'Erro interno no servidor ao cadastrar.' });
  }
};