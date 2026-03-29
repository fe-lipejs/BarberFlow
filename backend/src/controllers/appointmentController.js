// backend/src/controllers/appointmentController.js
const pool = require('../config/db');

exports.create = async (req, res) => {
  try {
    const { shop_id, date, time } = req.body;

    // 1. Busca os horários de funcionamento da loja
    const [shops] = await pool.query('SELECT operating_hours FROM shop WHERE id = ?', [shop_id]);
    const shopHours = JSON.parse(shops[0].operating_hours);

    // 2. Descobre qual dia da semana é a data do agendamento
    // 'domingo', 'segunda', etc.
    const dias = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];
    const diaSemana = dias[new Date(date).getDay()];
    const configDia = shopHours[diaSemana];

    // 3. VALIDAÇÃO: A loja abre nesse dia?
    if (!configDia || !configDia.isOpen) {
      return res.status(400).json({ error: 'A barbearia não abre neste dia.' });
    }

    // 4. VALIDAÇÃO: O horário está dentro do limite da loja?
    // Transformamos 14:00 em 1400 para comparar números
    const horaPretendida = parseInt(time.replace(':', ''));
    const horaAbre = parseInt(configDia.open.replace(':', ''));
    const horaFecha = parseInt(configDia.close.replace(':', ''));

    if (horaPretendida < horaAbre || horaPretendida >= horaFecha) {
      return res.status(400).json({ error: `Horário fora do funcionamento da loja (${configDia.open} às ${configDia.close}).` });
    }

    // Se passar nas regras, salva no banco...
    const { service_id, staff_id, client_name, client_phone } = req.body;
    await pool.query(
      'INSERT INTO appointments (shop_id, service_id, staff_id, client_name, client_phone, date, time) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [shop_id, service_id, staff_id, client_name || 'Encaixe', client_phone || '', date, time]
    );

    res.status(201).json({ message: 'Agendamento confirmado!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro interno ao validar agendamento.' });
  }
};

// 2. LISTAR AGENDAMENTOS (Filtra por Loja e, se for funcionário, filtra por ele)
exports.list = async (req, res) => {
  try {
    const shopId = req.user.shopId;
    const userId = req.user.id;
    const userRole = req.user.role;

    let query = `
      SELECT a.*, s.name as service_name, u.name as staff_name 
      FROM appointments a
      LEFT JOIN services s ON a.service_id = s.id
      LEFT JOIN users u ON a.staff_id = u.id
      WHERE a.shop_id = ?
    `;
    let params = [shopId];

    // SEGREDO DO ACESSO DO FUNCIONÁRIO: Se não for admin, ele só vê o DELE
    if (userRole !== 'admin') {
      query += ' AND a.staff_id = ?';
      params.push(userId);
    }

    query += ' ORDER BY a.date DESC, a.time ASC';

    const [apts] = await pool.query(query, params);
    res.json(apts);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar agendamentos.' });
  }
};