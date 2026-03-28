const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// ==========================================
// 1. BANCO DE DADOS SIMULADO (Memória)
// ==========================================
let barbers = [
  { id: 1, name: 'João', services: ['Corte', 'Barba'] },
  { id: 2, name: 'Marcos', services: ['Corte', 'Luzes'] }
];

let appointments = [];

// Configuração do salão do Admin (id: 1)
let shopSettings = {
  shopId: 1,
  shopName: 'Barbearia do Zé',
  theme: 'default' 
};


// ==========================================
// 2. ROTAS DA API
// ==========================================

// Rota de teste
app.get('/', (req, res) => {
  res.send('API da Barbearia Global rodando!');
});

// --- Rotas do Admin ---

// Atualizar o tema
app.put('/api/admin/settings/theme', (req, res) => {
  const { theme } = req.body;
  shopSettings.theme = theme;
  res.json({ message: 'Tema atualizado com sucesso!', theme: shopSettings.theme });
});

// Cadastrar um novo barbeiro
app.post('/api/admin/barbers', (req, res) => {
  const { name, username } = req.body;
  
  const newBarber = {
    id: barbers.length + 1,
    name,
    username, // Usado para o barbeiro logar e ver só a agenda dele
    services: [] 
  };
  
  barbers.push(newBarber);
  res.status(201).json({ message: 'Barbeiro cadastrado!', barber: newBarber });
});

// --- Rotas dos Barbeiros/Funcionários ---

// Barbeiro ver sua própria agenda
app.get('/api/barber/:id/schedule', (req, res) => {
  const barberId = parseInt(req.params.id);
  const mySchedule = appointments.filter(app => app.barberId === barberId);
  res.json(mySchedule);
});

// --- Rotas dos Clientes ---

// Cliente agendar um serviço
app.post('/api/appointments', (req, res) => {
  const { customerName, customerPhone, barberId, service, date, time } = req.body;
  
  const newAppointment = {
    id: appointments.length + 1,
    customerName,
    customerPhone,
    barberId,
    service,
    date,
    time,
    status: 'pending_deposit' // Aguardando pagamento
  };
  
  appointments.push(newAppointment);
  res.status(201).json({ message: 'Agendamento pré-reservado!', appointment: newAppointment });
});


// ==========================================
// 3. INICIANDO O SERVIDOR
// ==========================================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor backend rodando perfeitamente na porta ${PORT} 🚀`);
});