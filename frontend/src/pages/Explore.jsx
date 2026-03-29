// frontend/src/pages/Explore.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Search, Star, Navigation, Scissors, Crosshair } from 'lucide-react';

export default function Explore() {
  const navigate = useNavigate();
  const [userLocation, setUserLocation] = useState(null);
  
  // Paleta do Cliente (Pode ser um dark theme um pouco mais suave)
  const T = { bg: '#0a0a0b', surface: '#131314', surfaceAlt: '#1c1c1e', border: '#2c2c2e', text: '#ffffff', textMuted: '#a1a1aa', accent: '#d4af37' };

  // MOCK: Lista de barbearias que virão do Backend (já ordenadas por distância)
  const MOCK_SHOPS = [
    { id: 1, name: 'Navalha Real', rating: 4.9, reviews: 128, distance: '0.8 km', address: 'Centro, Vila Velha', link: 'navalha-real', img: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&q=80' },
    { id: 2, name: 'Barbearia do Zé', rating: 4.7, reviews: 85, distance: '2.1 km', address: 'Itapuã, Vila Velha', link: 'barbearia-do-ze', img: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&q=80' },
    { id: 3, name: 'Corte & Estilo', rating: 4.5, reviews: 42, distance: '4.5 km', address: 'Praia da Costa, Vila Velha', link: 'corte-estilo', img: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&q=80' }
  ];

  // Simula pegar a localização do GPS do usuário
  useEffect(() => {
    // Na vida real, usaríamos navigator.geolocation.getCurrentPosition()
    setTimeout(() => {
      setUserLocation("Vila Velha, ES");
    }, 1000);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: T.bg, color: T.text, fontFamily: "'DM Sans', sans-serif", paddingBottom: "80px" }}>
      
      {/* HEADER BUSCA */}
      <div style={{ background: T.surface, padding: "20px", position: "sticky", top: 0, zIndex: 50, borderBottom: `1px solid ${T.border}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
          <div>
            <p style={{ color: T.textMuted, fontSize: "12px", display: "flex", alignItems: "center", gap: "4px" }}>
              <Navigation size={12} color={T.accent} /> Sua localização
            </p>
            <h2 style={{ fontSize: "16px", fontWeight: 700 }}>{userLocation || "Buscando GPS..."}</h2>
          </div>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: T.surfaceAlt, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Scissors size={20} color={T.accent} />
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <Search size={18} color={T.textMuted} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
          <input 
            type="text" 
            placeholder="Buscar barbearia ou serviço..." 
            style={{ width: "100%", padding: "12px 12px 12px 40px", background: T.bg, border: `1px solid ${T.border}`, borderRadius: "12px", color: T.text, outline: "none", boxSizing: "border-box" }}
          />
        </div>
      </div>

      {/* ÁREA DO MAPA (Simulação visual) */}
      <div style={{ padding: "20px" }}>
        <div style={{ width: "100%", height: "200px", background: T.surfaceAlt, borderRadius: "16px", position: "relative", overflow: "hidden", border: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "center", backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}>
          {/* Fundo simulando mapa escuro */}
          <div style={{ position: "absolute", inset: 0, background: "rgba(10,10,11,0.6)" }}></div>
          
          {/* Pinos no mapa */}
          <div style={{ position: "absolute", top: "40%", left: "50%", transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ background: T.accent, color: T.bg, padding: "4px 8px", borderRadius: "8px", fontSize: "12px", fontWeight: 700, marginBottom: "4px" }}>Você</div>
            <Crosshair size={24} color={T.accent} />
          </div>

          <div style={{ position: "absolute", top: "20%", left: "30%", color: "#ef4444" }}>
            <MapPin size={28} fill="#ef4444" color={T.surface} />
          </div>
          <div style={{ position: "absolute", top: "60%", left: "70%", color: "#ef4444" }}>
            <MapPin size={28} fill="#ef4444" color={T.surface} />
          </div>

          <button style={{ position: "absolute", bottom: "10px", right: "10px", background: T.surface, border: `1px solid ${T.border}`, color: T.text, padding: "8px 12px", borderRadius: "8px", fontSize: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <MapPin size={14} /> Ver Mapa Completo
          </button>
        </div>
      </div>

      {/* LISTA DE BARBEARIAS (Ordenadas por proximidade) */}
      <div style={{ padding: "0 20px" }}>
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
          Barbearias Próximas
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {MOCK_SHOPS.map(shop => (
            <div 
              key={shop.id} 
              onClick={() => navigate(`/${shop.link}`)}
              style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: "16px", overflow: "hidden", display: "flex", gap: "12px", cursor: "pointer", transition: "transform 0.2s" }}
            >
              {/* Imagem da Barbearia */}
              <div style={{ width: "100px", minHeight: "100px", backgroundImage: `url(${shop.img})`, backgroundSize: "cover", backgroundPosition: "center" }} />
              
              {/* Informações */}
              <div style={{ padding: "12px 12px 12px 0", flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "4px" }}>
                  <h4 style={{ fontSize: "16px", fontWeight: 700, margin: 0 }}>{shop.name}</h4>
                  <span style={{ fontSize: "12px", color: T.accent, fontWeight: 700, background: `${T.accent}22`, padding: "2px 6px", borderRadius: "6px" }}>
                    {shop.distance}
                  </span>
                </div>
                
                <p style={{ fontSize: "13px", color: T.textMuted, margin: "0 0 8px 0", display: "flex", alignItems: "center", gap: "4px" }}>
                  <MapPin size={12} /> {shop.address}
                </p>
                
                <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px" }}>
                  <Star size={14} fill={T.accent} color={T.accent} />
                  <span style={{ fontWeight: 700 }}>{shop.rating}</span>
                  <span style={{ color: T.textMuted }}>({shop.reviews} avaliações)</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}