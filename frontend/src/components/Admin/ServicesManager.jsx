// frontend/src/components/Admin/ServicesManager.jsx
import { useState } from 'react';
import { Clock, Trash2, PlusCircle, DollarSign, Pencil } from 'lucide-react';
import { INIT_SERVICES } from '../../utils/constants';

export default function ServicesManager({ T }) {
  const [services, setServices] = useState(INIT_SERVICES);
  const [showAdd, setShowAdd] = useState(false);

  // Mocks do formulário
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState(30);

  // Estilos baseados no tema T passado por props
  const card = { background:T.surface, border:`1px solid ${T.border}`, borderRadius:16, padding: "20px" };
  const cardAlt = { background:T.surfaceAlt, border:`1px solid ${T.border}`, borderRadius:12, padding: "16px" };
  const btn = { background:T.accent, color:T.btnText, border:"none", borderRadius:10, padding:"10px 20px", fontWeight:700, cursor:"pointer", fontSize:14, display:"flex", alignItems:"center", gap:"8px" };
  const ghost = { background:"transparent", color:T.accent, border:`1px solid ${T.border}`, borderRadius:10, padding:"9px 20px", fontWeight:600, cursor:"pointer", fontSize:14 };
  const inp = { background:T.surfaceAlt, border:`1px solid ${T.border}`, borderRadius:10, padding:"12px", color:T.text, fontSize:14, width:"100%", outline:"none", boxSizing:"border-box", marginBottom: "15px" };
  const badge = (c) => ({ background:c+"22", color:c, borderRadius:20, padding:"4px 12px", fontSize:12, fontWeight:700, display:"flex", alignItems:"center", gap:"6px", width:"fit-content" });

  const addService = () => {
    if(!name || !price) return alert("Preencha os campos!");
    setServices([...services, { id: Date.now(), name, price, duration, desc: "Novo serviço adicionado" }]);
    setName(""); setPrice(""); setShowAdd(false);
  };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <p style={{ color:T.textMuted }}>Cadastre e gerencie os serviços oferecidos.</p>
        <button onClick={() => setShowAdd(!showAdd)} style={btn}>
          <PlusCircle size={18} /> Novo Serviço
        </button>
      </div>

      {/* FORMULÁRIO ADICIONAR */}
      {showAdd && (
        <div style={{ ...card, marginBottom: 24, borderColor: `${T.accent}44` }}>
          <h3 style={{ marginBottom: 15 }}>Adicionar Novo Serviço</h3>
          <input style={inp} placeholder="Nome do serviço (ex: Corte)" value={name} onChange={e=>setName(e.target.value)}/>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
             <input style={inp} type="number" placeholder="Preço R$" value={price} onChange={e=>setPrice(e.target.value)}/>
             <input style={inp} type="number" placeholder="Duração (min)" value={duration} onChange={e=>setDuration(e.target.value)}/>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={addService} style={btn}>Salvar</button>
            <button onClick={() => setShowAdd(false)} style={ghost}>Cancelar</button>
          </div>
        </div>
      )}

      {/* LISTA DE SERVIÇOS */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:16 }}>
        {services.map(svc => (
          <div key={svc.id} style={card}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:15 }}>
              <div>
                <div style={{ fontWeight:700, fontSize:18, marginBottom:4, color: T.text }}>{svc.name}</div>
                <div style={{ color:T.textMuted, fontSize:14 }}>{svc.desc}</div>
              </div>
              <div style={{ display: 'flex', gap: '5px' }}>
                <button style={{ background: 'none', border: 'none', color: T.textMuted, cursor: 'pointer' }}><Pencil size={16} /></button>
                <button 
                  style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                  onClick={() => setServices(services.filter(s=>s.id !== svc.id))}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", borderTop: `1px solid ${T.border}`, paddingTop: '15px' }}>
              <span style={badge(T.accent)}><Clock size={14}/> {svc.duration}min</span>
              <span style={{ color:T.accent, fontWeight:800, fontSize:22, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <DollarSign size={20} /> {svc.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}