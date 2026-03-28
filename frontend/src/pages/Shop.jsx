// frontend/src/pages/Shop.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { THEMES, INIT_SERVICES, INIT_STAFF, DAYS } from '../utils/constants';

// Ícones Profissionais
import { 
  MapPin, Star, Clock, CheckCircle2, ArrowLeft, 
  CreditCard, Calendar, User, Scissors
} from 'lucide-react';

// ===================== FUNÇÕES AUXILIARES DE CALENDÁRIO =====================
function getSlots(start="09:00", end="19:00", ls="12:00", le="13:00") {
  const toM = t => { const [h,m]=t.split(":").map(Number); return h*60+m; };
  const toS = m => `${String(Math.floor(m/60)).padStart(2,"0")}:${String(m%60).padStart(2,"0")}`;
  const slots=[]; let cur=toM(start), e=toM(end), a=toM(ls), b=toM(le);
  while(cur+30<=e){ if(!(cur>=a && cur<b)) slots.push(toS(cur)); cur+=30; }
  return slots;
}

function getCalDays(y, m) {
  const first=new Date(y,m,1).getDay(), total=new Date(y,m+1,0).getDate(), days=[];
  for(let i=0;i<first;i++) days.push(null);
  for(let d=1;d<=total;d++) days.push(d);
  return days;
}

export default function Shop() {
  const navigate = useNavigate();
  
  // O ideal no futuro é buscar o tema e os dados da loja no Node.js baseado na URL
  const T = THEMES.obsidian; 
  const shopName = "Navalha Real";
  const shopBio = "A barbearia premium de Vila Velha. Tradição, estilo e excelência.";

  // Estados de navegação interna (Loja vs Fluxo de Agendamento)
  const [view, setView] = useState("shop"); 
  
  // Dados simulados
  const [services] = useState(INIT_SERVICES);
  const [staff] = useState(INIT_STAFF);
  const [blocked] = useState(["2026-04-01", "2026-04-02"]);

  // Estados do Agendamento (Booking Flow)
  const [bkStep, setBkStep] = useState(1);
  const [bkSvc, setBkSvc] = useState(null);
  const [bkStaff, setBkStaff] = useState(null);
  const [bkDate, setBkDate] = useState(null);
  const [bkTime, setBkTime] = useState(null);
  const [bkInfo, setBkInfo] = useState({ name:"", phone:"", email:"" });
  const [bkPay, setBkPay] = useState("partial");
  const [bkDone, setBkDone] = useState(false);

  // Estilos globais da página
  const pg = { minHeight:"100vh", background:T.bg, color:T.text, fontFamily:"'DM Sans',sans-serif" };
  const card = { background:T.surface, border:`1px solid ${T.border}`, borderRadius:16 };
  const cardAlt = { background:T.surfaceAlt, border:`1px solid ${T.border}`, borderRadius:12 };
  const btn = { background:T.accent, color:T.btnText, border:"none", borderRadius:10, padding:"12px 24px", fontWeight:700, cursor:"pointer", fontSize:15, transition:"all .15s" };
  const ghost = { background:"transparent", color:T.accent, border:`1px solid ${T.border}`, borderRadius:10, padding:"11px 24px", fontWeight:600, cursor:"pointer", fontSize:15 };
  const inp = { background:T.surfaceAlt, border:`1px solid ${T.border}`, borderRadius:10, padding:"12px 16px", color:T.text, fontSize:15, width:"100%", outline:"none", boxSizing:"border-box" };
  const badge = (c) => ({ background:c+"22", color:c, borderRadius:20, padding:"4px 12px", fontSize:12, fontWeight:700, display:"flex", alignItems:"center", gap:"6px", width:"fit-content" });

  const startBooking = (svc = null) => {
    setBkSvc(svc);
    setBkStep(svc ? 2 : 1);
    setBkStaff(null); setBkDate(null); setBkTime(null); setBkDone(false);
    setView("booking");
    window.scrollTo(0,0);
  };

  // ===================== TELA DA LOJA (VITRINE) =====================
  if (view === "shop") {
    return (
      <div style={pg}>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap" rel="stylesheet"/>

        {/* BANNER */}
        <div style={{ height:220, background:`linear-gradient(135deg,${T.accent}50,${T.accentLight}28)`, position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", inset:0, backgroundImage:`repeating-linear-gradient(45deg,${T.accent}0a 0,${T.accent}0a 1px,transparent 1px,transparent 40px)` }}/>
          <button onClick={() => navigate("/")} style={{ position:"absolute", top:16, left:16, ...ghost, padding:"8px 16px", fontSize:13, display:"flex", alignItems:"center", gap:"6px", background:T.bg }}>
            <ArrowLeft size={16} /> Início
          </button>
          <div style={{ position:"absolute", bottom:-36, left:"50%", transform:"translateX(-50%)", width:72, height:72, borderRadius:"50%", background:`linear-gradient(135deg,${T.accent},${T.accentLight})`, display:"flex", alignItems:"center", justifyContent:"center", color:T.bg, border:`3px solid ${T.bg}`, boxShadow:`0 4px 24px ${T.accent}44` }}>
            <Scissors size={32} />
          </div>
        </div>

        {/* PERFIL */}
        <div style={{ textAlign:"center", padding:"52px 5% 28px" }}>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:30, fontWeight:800, marginBottom:8 }}>{shopName}</h1>
          <p style={{ color:T.textMuted, maxWidth:500, margin:"0 auto 14px", lineHeight:1.6 }}>{shopBio}</p>
          <div style={{ display:"flex", justifyContent:"center", gap:24, flexWrap:"wrap" }}>
            <span style={{ color:T.textMuted, fontSize:14, display:"flex", alignItems:"center", gap:6 }}><MapPin size={16}/> Vila Velha, ES</span>
            <span style={{ color:T.textMuted, fontSize:14, display:"flex", alignItems:"center", gap:6 }}><Star size={16} color="#f59e0b"/> 4.9 · 555 avaliações</span>
            <span style={{ color:"#22c55e", fontSize:14, display:"flex", alignItems:"center", gap:6 }}><CheckCircle2 size={16}/> Aberto agora</span>
          </div>
        </div>

        {/* SERVIÇOS */}
        <div style={{ padding:"0 5% 32px", maxWidth:960, margin:"0 auto" }}>
          <h2 style={{ fontSize:22, fontWeight:700, marginBottom:20 }}>Serviços</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:14 }}>
            {services.map(svc => (
              <div key={svc.id} onClick={() => startBooking(svc)}
                style={{ ...card, padding:20, cursor:"pointer", transition:"all .18s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=T.accent; e.currentTarget.style.transform="translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor=T.border; e.currentTarget.style.transform=""; }}
              >
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                  <div>
                    <div style={{ fontWeight:700, fontSize:17, marginBottom:5 }}>{svc.name}</div>
                    <div style={{ color:T.textMuted, fontSize:14, marginBottom:10 }}>{svc.desc}</div>
                    <span style={badge(T.accent)}><Clock size={14}/> {svc.duration}min</span>
                  </div>
                  <div style={{ textAlign:"right", marginLeft:16 }}>
                    <div style={{ color:T.accent, fontWeight:800, fontSize:22 }}>R${svc.price}</div>
                    <div style={{ ...btn, padding:"8px 14px", fontSize:13, marginTop:10, display:"inline-block" }}>Agendar</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* EQUIPE */}
        <div style={{ padding:"0 5% 64px", maxWidth:960, margin:"0 auto" }}>
          <h2 style={{ fontSize:22, fontWeight:700, marginBottom:20 }}>Nossa Equipe</h2>
          <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
            {staff.map(mb => (
              <div key={mb.id} style={{ ...card, padding:22, minWidth:180, textAlign:"center", flex:"1 1 180px", maxWidth:220 }}>
                <div style={{ width:60, height:60, borderRadius:"50%", background:`${mb.color}28`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 12px", fontSize:24, fontWeight:700, border:`2px solid ${mb.color}44`, color:mb.color }}>{mb.name[0]}</div>
                <div style={{ fontWeight:700, fontSize:16 }}>{mb.name}</div>
                <div style={{ color:T.textMuted, fontSize:13, marginTop:3 }}>{mb.role}</div>
                <div style={{ color:T.accent, fontSize:13, marginTop:6, display:"flex", alignItems:"center", justifyContent:"center", gap:4 }}>
                  <Star size={14} fill="currentColor"/> {mb.rating}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ===================== FLUXO DE AGENDAMENTO =====================
  const avail = bkSvc ? staff.filter(mb => mb.services.includes(bkSvc.id)) : staff;
  const slots = bkStaff ? getSlots(bkStaff.startTime, bkStaff.endTime, bkStaff.lunchStart, bkStaff.lunchEnd) : [];
  
  // Usando março de 2026 como base para o exemplo
  const calD = getCalDays(2026, 2); 
  const STEPS = ["Serviço", "Horário", "Seus Dados", "Pagamento"];

  if (bkDone) {
    return (
      <div style={{ ...pg, display:"flex", alignItems:"center", justifyContent:"center", minHeight:"100vh" }}>
        <div style={{ textAlign:"center", maxWidth:480, padding:"0 24px" }}>
          <div style={{ width:80, height:80, borderRadius:"50%", background:`${T.accent}22`, color:T.accent, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 28px", border:`2px solid ${T.accent}44` }}>
            <CheckCircle2 size={40} />
          </div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:36, fontWeight:800, marginBottom:12 }}>Agendado!</h2>
          <p style={{ color:T.textMuted, fontSize:16, marginBottom:28, lineHeight:1.7 }}>Seu horário está confirmado.<br/>Você receberá um lembrete no WhatsApp.</p>
          <div style={{ ...card, padding:20, marginBottom:28, textAlign:"left" }}>
            {[["Serviço", bkSvc?.name], ["Profissional", bkStaff?.name], ["Data", bkDate], ["Horário", bkTime]].map(([k,v]) => (
              <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:`1px solid ${T.border}` }}>
                <span style={{ color:T.textMuted, fontSize:14 }}>{k}</span>
                <strong style={{ fontSize:14 }}>{v}</strong>
              </div>
            ))}
          </div>
          <button onClick={() => setView("shop")} style={{ ...btn, width:"100%", fontSize:16, padding:14 }}>← Voltar para a Loja</button>
        </div>
      </div>
    );
  }

  return (
    <div style={pg}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap" rel="stylesheet"/>

      {/* HEADER DO AGENDAMENTO */}
      <div style={{ borderBottom:`1px solid ${T.border}`, padding:"16px 5%", background:T.surface, position:"sticky", top:0, zIndex:50 }}>
        <div style={{ maxWidth:760, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <button onClick={() => setView("shop")} style={{ background:"none", border:"none", cursor:"pointer", color:T.textMuted }}>
              <ArrowLeft size={24} />
            </button>
            <span style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:20 }}>{shopName}</span>
          </div>
          {/* Barra de Progresso Responsiva */}
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            {STEPS.map((s,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:4 }}>
                <div style={{ width:28, height:28, borderRadius:"50%", background:i+1<bkStep?T.accent:i+1===bkStep?T.accent:T.surfaceAlt, color:i+1<=bkStep?T.btnText:T.textMuted, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, border:`1px solid ${i+1<=bkStep?T.accent:T.border}`, transition:"all .2s" }}>
                  {i+1<bkStep ? <CheckCircle2 size={16}/> : i+1}
                </div>
                {i<STEPS.length-1 && <div style={{ width: window.innerWidth > 480 ? 20 : 10, height:2, background:i+1<bkStep?T.accent:T.border, transition:"all .2s" }}/>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth:760, margin:"0 auto", padding:"36px 5%" }}>
        
        {/* PASSO 1: SERVIÇO */}
        {bkStep===1 && (
          <div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:700, marginBottom:8 }}>Qual serviço?</h2>
            <p style={{ color:T.textMuted, marginBottom:28 }}>Escolha o que você quer fazer hoje</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:12 }}>
              {services.map(svc => (
                <div key={svc.id} onClick={() => { setBkSvc(svc); setBkStep(2); }}
                  style={{ ...card, padding:20, cursor:"pointer", transition:"all .15s", borderColor:bkSvc?.id===svc.id?T.accent:T.border }}
                >
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                    <div>
                      <div style={{ fontWeight:700, fontSize:16, marginBottom:4 }}>{svc.name}</div>
                      <div style={{ color:T.textMuted, fontSize:13, marginBottom:10 }}>{svc.desc}</div>
                      <span style={badge(T.accent)}><Clock size={12}/> {svc.duration}min</span>
                    </div>
                    <div style={{ color:T.accent, fontWeight:800, fontSize:22, marginLeft:12 }}>R${svc.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PASSO 2: PROFISSIONAL E DATA */}
        {bkStep===2 && (
          <div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:700, marginBottom:8 }}>Quando e com quem?</h2>
            
            <h3 style={{ fontSize:15, fontWeight:700, marginBottom:12, marginTop:24, color:T.textMuted, letterSpacing:.5, display:"flex", alignItems:"center", gap:8 }}><User size={16}/> PROFISSIONAL</h3>
            <div style={{ display:"flex", gap:12, marginBottom:28, flexWrap:"wrap" }}>
              {avail.map(mb => (
                <div key={mb.id} onClick={() => setBkStaff(mb)}
                  style={{ ...card, padding:16, cursor:"pointer", borderColor:bkStaff?.id===mb.id?T.accent:T.border, display:"flex", alignItems:"center", gap:12, transition:"all .15s", flex:"1 1 200px" }}
                >
                  <div style={{ width:44, height:44, borderRadius:"50%", background:`${mb.color}28`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:20, border:`2px solid ${mb.color}44`, color:mb.color, flexShrink:0 }}>{mb.name[0]}</div>
                  <div>
                    <div style={{ fontWeight:700 }}>{mb.name}</div>
                    <div style={{ color:T.textMuted, fontSize:13, display:"flex", alignItems:"center", gap:4 }}><Star size={12} fill="currentColor"/> {mb.rating} · {mb.role}</div>
                  </div>
                </div>
              ))}
            </div>

            {bkStaff && <>
              <h3 style={{ fontSize:15, fontWeight:700, marginBottom:12, color:T.textMuted, letterSpacing:.5, display:"flex", alignItems:"center", gap:8 }}><Calendar size={16}/> DATA — MARÇO 2026</h3>
              <div style={{ ...card, padding:20, marginBottom:22 }}>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4, marginBottom:8 }}>
                  {DAYS.map(d => <div key={d} style={{ textAlign:"center", fontSize:12, color:T.textMuted, fontWeight:600 }}>{d}</div>)}
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4 }}>
                  {calD.map((day,i) => {
                    if(!day) return <div key={i}/>;
                    const ds=`2026-03-${String(day).padStart(2,"0")}`;
                    const isBlk=blocked.includes(ds), isPast=day<28; // Simulando dia 28 como hoje
                    const dow=new Date(2026,2,day).getDay(), works=bkStaff.workDays.includes(dow);
                    const dis=isBlk||isPast||!works, sel=bkDate===ds;
                    return (
                      <div key={i} onClick={() => !dis && setBkDate(ds)}
                        style={{ aspectRatio:"1", display:"flex", alignItems:"center", justifyContent:"center", borderRadius:8, cursor:dis?"not-allowed":"pointer", fontSize:14, fontWeight:sel?700:400, background:sel?T.accent:"transparent", color:sel?T.btnText:dis?T.border:T.text, textDecoration:isBlk?"line-through":"none", transition:"all .1s" }}
                      >{day}</div>
                    );
                  })}
                </div>
              </div>

              {bkDate && <>
                <h3 style={{ fontSize:15, fontWeight:700, marginBottom:12, color:T.textMuted, letterSpacing:.5, display:"flex", alignItems:"center", gap:8 }}><Clock size={16}/> HORÁRIOS DISPONÍVEIS</h3>
                <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:28 }}>
                  {slots.map(sl => (
                    <div key={sl} onClick={() => setBkTime(sl)}
                      style={{ padding:"10px 18px", borderRadius:10, cursor:"pointer", border:`1px solid ${bkTime===sl?T.accent:T.border}`, background:bkTime===sl?T.accent:T.surfaceAlt, color:bkTime===sl?T.btnText:T.text, fontWeight:bkTime===sl?700:400, fontSize:15, transition:"all .12s" }}
                    >{sl}</div>
                  ))}
                </div>
              </>}
            </>}

            <div style={{ display:"flex", gap:12 }}>
              <button onClick={() => setBkStep(1)} style={ghost}>Voltar</button>
              {bkStaff && bkDate && bkTime && <button onClick={() => setBkStep(3)} style={{ ...btn, flex:1 }}>Continuar</button>}
            </div>
          </div>
        )}

        {/* PASSO 3: DADOS DO CLIENTE */}
        {bkStep===3 && (
          <div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:700, marginBottom:8 }}>Seus dados</h2>
            <p style={{ color:T.textMuted, marginBottom:28 }}>Para confirmar e enviar lembretes pelo WhatsApp</p>
            <div style={{ display:"flex", flexDirection:"column", gap:16, marginBottom:24 }}>
              {[["Nome completo","text","Seu nome completo","name"],["WhatsApp","tel","(27) 99999-9999","phone"],["E-mail (opcional)","email","seu@email.com","email"]].map(([label,type,ph,field]) => (
                <div key={field}>
                  <label style={{ display:"block", marginBottom:8, fontSize:14, fontWeight:600, color:T.textMuted }}>{label}</label>
                  <input style={inp} type={type} placeholder={ph} value={bkInfo[field]} onChange={e => setBkInfo({...bkInfo, [field]:e.target.value})}/>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", gap:12 }}>
              <button onClick={() => setBkStep(2)} style={ghost}>Voltar</button>
              <button onClick={() => { if(bkInfo.name&&bkInfo.phone) setBkStep(4); }} style={{ ...btn, flex:1, opacity:bkInfo.name&&bkInfo.phone?1:.4 }}>Ir para Pagamento</button>
            </div>
          </div>
        )}

        {/* PASSO 4: PAGAMENTO */}
        {bkStep===4 && (
          <div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:700, marginBottom:8 }}>Pagamento</h2>
            <p style={{ color:T.textMuted, marginBottom:28 }}>Pague para garantir seu horário e evitar filas</p>
            <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:28 }}>
              {[
                { type:"partial", label:"Entrada + Restante na hora", sub:`Pague R$${Math.round((bkSvc?.price||0)/2)} agora · R$${Math.round((bkSvc?.price||0)/2)} ao chegar`, tag:"Mais popular" },
                { type:"full", label:"Pagamento completo agora", sub:`Pague R$${bkSvc?.price} e garanta 5% de desconto`, tag:"5% OFF" },
              ].map(opt => (
                <div key={opt.type} onClick={() => setBkPay(opt.type)}
                  style={{ ...card, padding:20, cursor:"pointer", borderColor:bkPay===opt.type?T.accent:T.border, position:"relative" }}
                >
                  <div style={{ position:"absolute", top:-10, right:16, ...badge(T.accent), fontSize:11 }}>{opt.tag}</div>
                  <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                    <div style={{ width:20, height:20, borderRadius:"50%", border:`2px solid ${bkPay===opt.type?T.accent:T.border}`, background:bkPay===opt.type?T.accent:"transparent", flexShrink:0 }}/>
                    <div>
                      <div style={{ fontWeight:700, fontSize:16 }}>{opt.label}</div>
                      <div style={{ color:T.textMuted, fontSize:14, marginTop:4 }}>{opt.sub}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ ...card, padding:24, marginBottom:20 }}>
              <h4 style={{ fontWeight:700, marginBottom:18, display:"flex", alignItems:"center", gap:8 }}><CreditCard size={18}/> Dados do Cartão</h4>
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                <input style={inp} placeholder="•••• •••• •••• ••••"/>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                  <input style={inp} placeholder="MM / AA"/>
                  <input style={inp} placeholder="CVV"/>
                </div>
                <input style={inp} placeholder="Nome impresso no cartão"/>
              </div>
            </div>

            <div style={{ ...cardAlt, padding:16, marginBottom:20, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <span style={{ color:T.textMuted }}>Total agora:</span>
              <span style={{ fontWeight:800, fontSize:24, color:T.accent }}>R$ {bkPay==="partial"?Math.round((bkSvc?.price||0)/2):bkSvc?.price}</span>
            </div>

            <div style={{ display:"flex", gap:12 }}>
              <button onClick={() => setBkStep(3)} style={ghost}>Voltar</button>
              <button onClick={() => setBkDone(true)} style={{ ...btn, flex:1, fontSize:16, padding:14, display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                 Confirmar <CheckCircle2 size={18}/>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}