// backend/src/controllers/serviceController.js
const pool = require('../config/db');

exports.listByShop = async (req, res) => {
  try {
    const shopId = req.user ? req.user.shopId : req.params.shopId;
    const [services] = await pool.query('SELECT * FROM services WHERE shop_id = ? ORDER BY name ASC', [shopId]);
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao listar serviços.' });
  }
};

// ATUALIZADO: Criar com Imagem
exports.create = async (req, res) => {
  try {
    const { name, description, duration, price } = req.body;
    const shopId = req.user.shopId;
    
    // Se veio arquivo, monta a URL. Se não, fica nulo.
    const imageUrl = req.file ? `http://localhost:5000/uploads/${req.file.filename}` : null;

    if (!name || !price || !duration) {
      return res.status(400).json({ error: 'Preencha os campos obrigatórios.' });
    }

    const [result] = await pool.query(
      'INSERT INTO services (shop_id, name, description, duration, price, image_url) VALUES (?, ?, ?, ?, ?, ?)',
      [shopId, name, description, duration, price, imageUrl]
    );

    res.status(201).json({ message: 'Serviço cadastrado!', serviceId: result.insertId, image_url: imageUrl });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao cadastrar serviço.' });
  }
};

// ATUALIZADO: Editar com Imagem
exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, duration, price } = req.body;
    const shopId = req.user.shopId;

    let query = 'UPDATE services SET name = ?, description = ?, duration = ?, price = ?';
    let values = [name, description, duration, price];

    // Se o cara mandou uma foto nova na edição, a gente atualiza a URL também
    if (req.file) {
      const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
      query += ', image_url = ?';
      values.push(imageUrl);
    }

    query += ' WHERE id = ? AND shop_id = ?';
    values.push(id, shopId);

    const [result] = await pool.query(query, values);

    if (result.affectedRows === 0) return res.status(404).json({ error: 'Serviço não encontrado.' });
    res.json({ message: 'Serviço atualizado com sucesso!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao atualizar serviço.' });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;
    const shopId = req.user.shopId;
    const [result] = await pool.query('DELETE FROM services WHERE id = ? AND shop_id = ?', [id, shopId]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Serviço não encontrado.' });
    res.json({ message: 'Serviço deletado com sucesso!' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar serviço.' });
  }
};