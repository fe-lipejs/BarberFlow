// backend/src/controllers/staffController.js
const pool = require('../config/db');
const bcrypt = require('bcryptjs');

exports.list = async (req, res) => {
  try {
    const shopId = req.user.shopId;
    const [staff] = await pool.query(
      'SELECT id, name, email, role, working_hours FROM users WHERE shop_id = ?', [shopId]
    );
    const formatted = staff.map(s => ({ ...s, working_hours: s.working_hours ? JSON.parse(s.working_hours) : null }));
    res.json(formatted);
  } catch (e) { res.status(500).send(); }
};

// NOVA FUNÇÃO: Cadastrar Barbeiro
exports.create = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const shopId = req.user.shopId;
    const hashedPassword = await bcrypt.hash(password, 10);

    // Horário padrão inicial (Almoço 12h-13h)
    const defaultHours = JSON.stringify({ lunch_start: '12:00', lunch_end: '13:00' });

    await pool.query(
      'INSERT INTO users (shop_id, name, email, password, role, working_hours) VALUES (?, ?, ?, ?, ?, ?)',
      [shopId, name, email, hashedPassword, 'barber', defaultHours]
    );

    res.status(201).json({ message: 'Barbeiro adicionado!' });
  } catch (e) { res.status(500).json({ error: 'E-mail já cadastrado.' }); }
};

exports.updateHours = async (req, res) => {
  try {
    await pool.query('UPDATE users SET working_hours = ? WHERE id = ?', [JSON.stringify(req.body.working_hours), req.params.id]);
    res.json({ message: 'OK' });
  } catch (e) { res.status(500).send(); }
};

// backend/src/controllers/staffController.js

exports.deleteStaff = async (req, res) => {
  try {
    const { id } = req.params; // ID de quem vai ser apagado
    const requesterRole = req.user.role; // Quem está pedindo (Admin ou Barber)
    const requesterId = req.user.id;
    const shopId = req.user.shopId;

    // REGRA 1: Só Admin pode apagar usuários
    if (requesterRole !== 'admin') {
      return res.status(403).json({ error: 'Apenas administradores podem remover funcionários.' });
    }

    // REGRA 2: Não permitir que o Admin apague a si mesmo por engano nesta tela
    if (parseInt(id) === requesterId) {
      return res.status(400).json({ error: 'Você não pode remover sua própria conta de administrador aqui.' });
    }

    // Executa a remoção garantindo que o funcionário pertence à mesma loja
    await pool.query('DELETE FROM users WHERE id = ? AND shop_id = ?', [id, shopId]);

    res.json({ message: 'Funcionário removido com sucesso!' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao remover funcionário.' });
  }
};