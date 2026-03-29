// frontend/src/pages/Shop.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { THEMES } from '../utils/constants';
import { Scissors, Clock, ChevronRight, Calendar, User, CheckCircle, MapPin } from 'lucide-react';

export default function Shop() {
  const { shopLink } = useParams(); // Pega o "navalha-real" da URL
  const navigate = useNavigate();

  // ESTADOS
  const [shop, setShop] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [step, setStep] = useState(1); // 1: Serviço, 2: Data/Hora, 3: Confirmar
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [clientInfo, setClientInfo] = useState({ name: '', phone: '' });

  // 1. BUSCAR DADOS DA LOJA E SERVIÇOS
  useEffect(() => {
    async function loadData() {
      try {
        // Busca info da loja pelo link (slug)
        // Por enquanto, como estamos em teste, vamos assumir ID 1 ou buscar por nome
        const shopRes = await axios.get(`http://localhost:5000/api/shop/settings/public/${shopLink}`);
        const shopData = shopRes.data;
        setShop(shopData);

        // Busca os serviços dessa loja
        const servRes = await axios.get(`http://localhost:5000/api/services/shop/${shopData.id}`);
        setServices(servRes.data);
      } catch (error) {
        console.error("Erro ao carregar loja:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [shopLink]);

  // 2. FINALIZAR AGENDAMENTO REAL
  const handleFinishBooking = async () => {
    try {
      await axios.post('http://localhost:5000/api/appointments/book', {
        shop_id: shop.id,
        service_id: selectedService.id,
        staff_id: 1, // Por enquanto enviando para o barbeiro 1
        client_name: clientInfo.name,
        client_phone: clientInfo.phone,
        date: selectedDate,
        time: selectedTime
      });

      alert("Agendamento realizado com sucesso!");
      setStep(4); // Tela de sucesso
    } catch (error) {
      alert("Erro ao agendar. Tente novamente.");
    }
  };

  if (loading) return <div style={{ background: '#0a0a0b', color: '#fff', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Carregando barbearia...</div>;
  if (!shop) return <div style={{ background: '#0a0a0b', color: '#fff', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Barbearia não encontrada.</div>;

  const T = THEMES[shop.theme] || THEMES.obsidian;

  return (
    <div style={{ minHeight: '100vh', background: T.bg, color: T.text, fontFamily: "'DM Sans', sans-serif" }}>
      
      {/* HEADER DA LOJA */}
      <header style={{ padding: '40px 20px', textAlign: 'center', background: T.surface, borderBottom: `1px solid ${T.border}` }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: T.accent, margin: '0 auto 15px', overflow: 'hidden', border: `2px solid ${T.accent}` }}>
          {shop.logo_url ? <img src={shop.logo_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Scissors size={40} style={{ marginTop: 20 }} />}
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 800 }}>{shop.name}</h1>
        <p style={{ color: T.textMuted, fontSize: 14, marginTop: 5 }}>{shop.bio}</p>
      </header>

      <main style={{ maxWidth: 500, margin: '0 auto', padding: '20px' }}>
        
        {/* PASSO 1: ESCOLHER SERVIÇO */}
        {step === 1 && (
          <div>
            <h3 style={{ marginBottom: 20 }}>Escolha o serviço:</h3>
            {services.map(s => (
              <div key={s.id} onClick={() => { setSelectedService(s); setStep(2); }} style={{ background: T.surface, padding: 16, borderRadius: 12, marginBottom: 12, border: `1px solid ${T.border}`, cursor: 'pointer', display: 'flex', gap: 15, alignItems: 'center' }}>
                <div style={{ width: 60, height: 60, borderRadius: 8, background: T.bg, backgroundImage: `url(${s.image_url})`, backgroundSize: 'cover' }}>
                  {!s.image_url && <Scissors size={20} style={{ margin: 20, opacity: 0.2 }} />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{s.name}</div>
                  <div style={{ fontSize: 12, color: T.textMuted }}>{s.duration} min</div>
                </div>
                <div style={{ fontWeight: 800, color: T.accent }}>R$ {Number(s.price).toFixed(2)}</div>
              </div>
            ))}
          </div>
        )}

        {/* PASSO 2: DATA E HORA */}
        {step === 2 && (
          <div>
            <button onClick={() => setStep(1)} style={{ color: T.accent, background: 'none', border: 'none', marginBottom: 20, cursor: 'pointer' }}>← Voltar</button>
            <h3 style={{ marginBottom: 20 }}>Quando você quer vir?</h3>
            <input type="date" style={{ width: '100%', padding: 15, borderRadius: 12, background: T.surface, border: `1px solid ${T.border}`, color: T.text, marginBottom: 15 }} onChange={e => setSelectedDate(e.target.value)} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'].map(h => (
                <button key={h} onClick={() => { setSelectedTime(h); setStep(3); }} style={{ padding: 12, borderRadius: 8, background: T.surface, border: `1px solid ${T.border}`, color: T.text, cursor: 'pointer' }}>{h}</button>
              ))}
            </div>
          </div>
        )}

        {/* PASSO 3: DADOS DO CLIENTE */}
        {step === 3 && (
          <div style={{ background: T.surface, padding: 25, borderRadius: 20, border: `1px solid ${T.border}` }}>
            <h3 style={{ marginBottom: 20 }}>Para finalizar...</h3>
            <input placeholder="Seu nome" style={{ width: '100%', padding: 15, borderRadius: 12, background: T.bg, border: `1px solid ${T.border}`, color: T.text, marginBottom: 15 }} onChange={e => setClientInfo({...clientInfo, name: e.target.value})} />
            <input placeholder="WhatsApp" style={{ width: '100%', padding: 15, borderRadius: 12, background: T.bg, border: `1px solid ${T.border}`, color: T.text, marginBottom: 25 }} onChange={e => setClientInfo({...clientInfo, phone: e.target.value})} />
            <button onClick={handleFinishBooking} style={{ width: '100%', padding: 16, borderRadius: 12, background: T.accent, color: T.bg, fontWeight: 700, border: 'none', cursor: 'pointer' }}>Confirmar Agendamento</button>
          </div>
        )}

        {/* PASSO 4: SUCESSO */}
        {step === 4 && (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <CheckCircle size={64} color="#22c55e" style={{ marginBottom: 20 }} />
            <h2>Tudo pronto!</h2>
            <p style={{ color: T.textMuted, marginTop: 10 }}>Seu horário foi reservado e o barbeiro já está te esperando.</p>
            <button onClick={() => setStep(1)} style={{ marginTop: 30, background: T.surface, color: T.text, border: `1px solid ${T.border}`, padding: '10px 20px', borderRadius: 8 }}>Fazer outro agendamento</button>
          </div>
        )}
      </main>
    </div>
  );
}