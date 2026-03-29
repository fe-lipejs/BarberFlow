// backend/src/server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const bcrypt = require('bcryptjs');
const pool = require('./config/db');
const staffRoutes = require('./routes/staffRoutes');

// Importação das Rotas
const authRoutes = require('./routes/authRoutes');
const shopRoutes = require('./routes/shopRoutes');
const serviceRoutes = require('./routes/serviceRoutes'); 
const appointmentRoutes = require('./routes/appointmentRoutes');

dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas da API (Removi as duplicadas)
app.use('/api/auth', authRoutes);
app.use('/api/shop', shopRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/staff', staffRoutes); 

// Servindo arquivos estáticos (Uploads)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Rota de Setup
app.get('/api/setup', async (req, res) => {
  try {
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', ['admin@navalhareal.com']);
    if (users.length > 0) return res.json({ message: 'O Admin já existe!' });

    const hashedPassword = await bcrypt.hash('12345678', 10);
    await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Administrador', 'admin@navalhareal.com', hashedPassword, 'admin']
    );
    res.json({ message: 'Admin criado com sucesso!' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar admin' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor backend rodando na porta ${PORT}`);
});