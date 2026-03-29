// frontend/src/pages/Landing.jsx
import { useNavigate } from 'react-router-dom';
import { Scissors, CheckCircle, ChevronRight, Star, Users, Globe, LogIn, Search, MapPin } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  const T = {
    bg: '#0a0a0b',
    surface: '#131314',
    surfaceAlt: '#1c1c1e',
    border: '#2c2c2e',
    text: '#ffffff',
    textMuted: '#a1a1aa',
    accent: '#d4af37',
    accentHover: '#f3c746',
  };

  const PLANS = [
    {
      id: 'solo',
      name: 'Plano Solo',
      price: 'R$ 49',
      desc: 'Perfeito para o barbeiro autônomo que quer profissionalizar o atendimento.',
      features: ['1 Barbeiro', 'Agendamentos Ilimitados', 'Lembretes automáticos', 'Link de agendamento padrão'],
      icon: Star,
    },
    {
      id: 'equipe',
      name: 'Plano Equipe',
      price: 'R$ 99',
      desc: 'Para barbearias em crescimento que precisam gerenciar funcionários.',
      features: ['Até 5 Barbeiros', 'Gestão de comissões', 'Relatórios financeiros', 'Painel individual'],
      icon: Users,
      highlight: true,
    },
    {
      id: 'premium',
      name: 'Plano Chefe',
      price: 'R$ 199',
      desc: 'A experiência completa com a sua marca em evidência no mercado.',
      features: ['Barbeiros Ilimitados', 'Domínio Próprio (.com.br)', 'Personalização total', 'Suporte VIP'],
      icon: Globe,
    }
  ];

  return (
    <div style={{ minHeight: "100vh", background: T.bg, color: T.text, fontFamily: "'DM Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet" />

      {/* NAVBAR */}
      <nav style={{ padding: "20px 5%", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${T.border}`, background: T.surface, position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg, ${T.accent}, #e2c050)`, display: "flex", alignItems: "center", justifyContent: "center", color: T.bg }}>
            <Scissors size={20} />
          </div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 800 }}>BarberFlow</span>
        </div>

        <button
          onClick={() => navigate('/login')}
          style={{ display: "flex", alignItems: "center", gap: "8px", background: "transparent", border: `1px solid ${T.border}`, color: T.text, padding: "8px 16px", borderRadius: "8px", cursor: "pointer", fontWeight: 500 }}
        >
          <LogIn size={18} /> Área do Lojista
        </button>
      </nav>

      {/* HERO SECTION (A BIFURCAÇÃO) */}
      <header style={{ padding: "100px 5%", textAlign: "center", maxWidth: "900px", margin: "0 auto" }}>

        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "56px", fontWeight: 900, lineHeight: 1.1, marginBottom: "24px" }}>
          O encontro perfeito entre <br />
          <span style={{ color: T.accent }}>estilo e praticidade.</span>
        </h1>
        <p style={{ fontSize: "18px", color: T.textMuted, marginBottom: "40px", lineHeight: 1.6, maxWidth: "700px", margin: "0 auto" }}>
          Você dita as regras. Se você é um cliente procurando um talento para o seu cabelo, ou um dono de barbearia querendo lotar a agenda, o lugar é aqui.
        </p>

        {/* OS DOIS CAMINHOS */}
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>

          {/* BOTÃO CLIENTE */}
          <button
            onClick={() => navigate('/explorar')}
            style={{ background: T.surfaceAlt, color: T.text, border: `2px solid ${T.border}`, padding: "16px 32px", borderRadius: "12px", fontSize: "16px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "10px", transition: "all 0.2s" }}
            onMouseOver={(e) => e.currentTarget.style.borderColor = T.accent}
            onMouseOut={(e) => e.currentTarget.style.borderColor = T.border}
          >
            <Search size={20} color={T.accent} /> Quero cortar o cabelo
          </button>

          {/* BOTÃO DONO DE BARBEARIA */}
          <button
            onClick={() => navigate('/cadastro')}

            style={{ background: T.accent, color: T.bg, border: "none", padding: "16px 32px", borderRadius: "12px", fontSize: "16px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "10px", boxShadow: `0 8px 24px ${T.accent}44` }}
          >
            Sou Barbeiro (Teste Grátis) <ChevronRight size={20} />
          </button>

        </div>

        <div style={{ marginTop: "40px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", color: T.textMuted, fontSize: "14px" }}>
          <MapPin size={16} color={T.accent} /> Encontre os melhores profissionais de Vila Velha e região.
        </div>
      </header>

      {/* PLANOS PARA BARBEIROS (PRICING) */}
      <section style={{ padding: "80px 5%", background: T.surfaceAlt }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div style={{ display: "inline-block", padding: "6px 16px", background: `${T.accent}22`, color: T.accentHover, borderRadius: "20px", fontSize: "13px", fontWeight: 700, marginBottom: "16px" }}>
            PARA EMPREENDEDORES
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "36px", fontWeight: 800, marginBottom: "16px" }}>Gerencie sua barbearia</h2>
          <p style={{ color: T.textMuted, fontSize: "16px" }}>Planos que crescem junto com o seu negócio. 30 dias grátis.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px", maxWidth: "1100px", margin: "0 auto" }}>
          {PLANS.map(plan => {
            const Icon = plan.icon;
            return (
              <div key={plan.id} style={{
                background: T.surface,
                border: `2px solid ${plan.highlight ? T.accent : T.border}`,
                borderRadius: "20px",
                padding: "40px 30px",
                position: "relative",
                transform: plan.highlight ? "scale(1.05)" : "scale(1)",
                boxShadow: plan.highlight ? `0 20px 40px rgba(0,0,0,0.5)` : 'none'
              }}>
                {plan.highlight && (
                  <div style={{ position: "absolute", top: "-14px", left: "50%", transform: "translateX(-50%)", background: T.accent, color: T.bg, padding: "4px 16px", borderRadius: "20px", fontSize: "13px", fontWeight: 700 }}>
                    MAIS VENDIDO
                  </div>
                )}

                <Icon size={32} color={T.accent} style={{ marginBottom: "20px" }} />
                <h3 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "8px" }}>{plan.name}</h3>
                <p style={{ color: T.textMuted, fontSize: "14px", minHeight: "40px", marginBottom: "20px" }}>{plan.desc}</p>

                <div style={{ marginBottom: "30px" }}>
                  <span style={{ fontSize: "40px", fontWeight: 800 }}>{plan.price}</span>
                  <span style={{ color: T.textMuted }}>/mês</span>
                </div>

                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 30px 0", display: "flex", flexDirection: "column", gap: "12px" }}>
                  {plan.features.map((feat, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15px" }}>
                      <CheckCircle size={18} color={T.accent} /> {feat}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => alert('Em breve: Direcionar para criação da conta!')}
                  style={{
                    width: "100%", padding: "14px", borderRadius: "10px", fontWeight: 700, cursor: "pointer", fontSize: "16px", transition: "all .2s",
                    background: plan.highlight ? T.accent : "transparent",
                    color: plan.highlight ? T.bg : T.text,
                    border: `2px solid ${plan.highlight ? T.accent : T.border}`
                  }}
                >
                  Assinar {plan.name}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "40px 5%", textAlign: "center", background: T.surface, borderTop: `1px solid ${T.border}`, color: T.textMuted, fontSize: "14px" }}>
        <p>© 2026 BarberFlow. O elo entre os melhores profissionais e você.</p>
      </footer>
    </div>
  );
}