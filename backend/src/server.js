// backend/src/server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const bcrypt = require('bcryptjs');
const pool = require('./config/db'); // Puxando nossa conexão com o banco

dotenv.config();

const app = express();
// Importa as rotas de autenticação
const authRoutes = require('./routes/authRoutes');

// Middlewares (Configurações básicas)
app.use(cors());
app.use(express.json());

// Avisa o Express para usar essas rotas no endereço /api/auth
app.use('/api/auth', authRoutes);

// Liberando a pasta 'uploads' para o React conseguir ler as imagens depois
app.use('/uploads', express.static(path.join(__dirname, '../../uploads')));

// ==========================================
// ROTA MÁGICA DE SETUP (Cria o primeiro Admin)
// ==========================================
app.get('/api/setup', async (req, res) => {
  try {
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', ['admin@navalhareal.com']);
    
    if (users.length > 0) {
      return res.json({ message: 'O Admin já existe no banco de dados!' });
    }

    // Criptografa a senha '12345678'
    const hashedPassword = await bcrypt.hash('12345678', 10);
    
    // Insere o admin no banco
    await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Administrador', 'admin@navalhareal.com', hashedPassword, 'admin']
    );

    res.json({ message: 'Admin criado com sucesso! E-mail: admin@navalhareal.com | Senha: 12345678' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao criar admin' });
  }
});

// ==========================================
// ROTA DE TESTE (Para ver se o React está lendo o Node)
// ==========================================
app.get('/api/test', async (req, res) => {
  try {
    const [shop] = await pool.query('SELECT name, theme FROM shop WHERE id = 1');
    res.json({ message: 'Conexão com MariaDB perfeita!', shop: shop[0] });
  } catch (error) {
    res.status(500).json({ error: 'Erro no banco de dados' });
  }
});


// Ligando o servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor backend rodando na porta ${PORT}`);
});