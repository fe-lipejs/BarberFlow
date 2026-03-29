// backend/src/controllers/shopController.js
const pool = require('../config/db');

exports.uploadLogo = async (req, res) => {
  try {
    // req.user.shopId virá do nosso middleware de segurança (faremos em seguida)
    // Como ainda não ativamos o middleware, vamos simular que é a loja 1 por enquanto
    const shopId = req.user ? req.user.shopId : 1; 

    if (!req.file) {
      return res.status(400).json({ error: 'Nenhuma imagem foi enviada.' });
    }

    // Cria a URL pública da imagem (ex: http://localhost:5000/uploads/nome-da-foto.png)
    const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;

    // Atualiza o MariaDB com o link da nova logo
    await pool.query('UPDATE shop SET logo_url = ? WHERE id = ?', [imageUrl, shopId]);

    res.json({ 
      message: 'Logo atualizada com sucesso!', 
      logo_url: imageUrl 
    });

  } catch (error) {
    console.error('Erro no upload:', error);
    res.status(500).json({ error: 'Erro ao salvar a imagem.' });
  }
};

//Salvar configurações da Loja (Nome, Bio e Horários)
exports.updateSettings = async (req, res) => {
  try {
    const shopId = req.user.shopId; // Vem do token (Segurança!)
    const { name, bio, theme, operating_hours } = req.body;

    // Transforma o objeto de horários em uma string (texto) para salvar no banco
    const hoursString = JSON.stringify(operating_hours);

    await pool.query(
      'UPDATE shop SET name = ?, bio = ?, theme = ?, operating_hours = ? WHERE id = ?',
      [name, bio, theme, hoursString, shopId]
    );

    res.json({ message: 'Configurações da loja atualizadas com sucesso!' });

  } catch (error) {
    console.error('Erro ao atualizar loja:', error);
    res.status(500).json({ error: 'Erro ao salvar as configurações.' });
  }
};

exports.getSettings = async (req, res) => {
  try {
    const shopId = req.user.shopId;
    const [shop] = await pool.query('SELECT * FROM shop WHERE id = ?', [shopId]);
    
    if (shop.length === 0) return res.status(404).json({ error: 'Loja não encontrada' });

    // Converte a string do banco de volta para Objeto JSON para o React entender
    if (shop[0].operating_hours) {
      shop[0].operating_hours = JSON.parse(shop[0].operating_hours);
    }

    res.json(shop[0]);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar dados da loja' });
  }
};

exports.getPublicShop = async (req, res) => {
  try {
    const { slug } = req.params;
    // Aqui buscamos pelo nome ou criamos uma coluna 'slug' no banco. 
    // Por enquanto, para seu teste, vamos buscar a loja ID 1:
    const [shop] = await pool.query('SELECT * FROM shop WHERE id = 1');
    
    if (shop.length === 0) return res.status(404).json({ error: 'Loja não encontrada' });
    
    if (shop[0].operating_hours) {
      shop[0].operating_hours = JSON.parse(shop[0].operating_hours);
    }
    res.json(shop[0]);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar loja' });
  }
};