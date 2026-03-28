// backend/src/controllers/authController.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

exports.login = async (req, res) => {
  const { email, password } = req.body;
  console.log(email,password);

  try {
    // 1. Busca o usuário pelo e-mail
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    
    // Se não achou o e-mail, barra o acesso
    if (users.length === 0) {
      return res.status(401).json({ error: 'E-mail ou senha incorretos!' });
    }

    const user = users[0];

    // 2. Compara a senha digitada com a senha embaralhada do banco
    const isValidPassword = await bcrypt.compare(password, user.password);
    
    if (!isValidPassword) {
      return res.status(401).json({ error: 'E-mail ou senha incorretos!' });
    }

    // 3. Gera o crachá VIP (Token JWT) com o ID e o Papel (Role) do usuário
    const token = jwt.sign(
      { id: user.id, role: user.role, shopId: user.shop_id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' } // O login dura 7 dias
    );

    // 4. Devolve o crachá e os dados do usuário pro Frontend
    res.json({
      message: 'Login realizado com sucesso!',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role, // Aqui vai dizer se ele é 'admin' ou 'barber'
        profileImage: user.profile_image_url
      }
    });

  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ error: 'Erro interno no servidor.' });
  }
};