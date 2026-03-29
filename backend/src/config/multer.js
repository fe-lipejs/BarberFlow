// backend/src/config/multer.js
const multer = require('multer');
const path = require('path');
const crypto = require('crypto');

const storage = multer.diskStorage({
  // Diz para onde a foto vai (pasta backend/uploads)
  destination: (req, file, cb) => {
    cb(null, path.resolve(__dirname, '..', '..', 'uploads'));
  },
  // Renomeia a foto para não ter conflito (ex: 1a2b3c-minhalogo.png)
  filename: (req, file, cb) => {
    const hash = crypto.randomBytes(10).toString('hex');
    const fileName = `${hash}-${file.originalname.replace(/\s/g, '_')}`; // Tira os espaços do nome
    cb(null, fileName);
  }
});

module.exports = multer({ storage });