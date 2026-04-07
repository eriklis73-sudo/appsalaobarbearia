import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase";

const AGENDAMENTOS = [
  { hora:"09:00", iniciais:"CS", nome:"Carlos Silva", servico:"Corte + Barba · R$75", status:"Confirmado" },
  { hora:"10:30", iniciais:"MR", nome:"Marcos Ribeiro", servico:"Corte · R$45", status:"Aguardando" },
  { hora:"11:30", iniciais:"JO", nome:"João Oliveira", servico:"Hidratação + Corte · R$90", status:"Confirmado" },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const cpf = localStorage.getItem("salaopro_cpf");

  useEffect(() => {
    if (!cpf) { navigate("/"); return; }
    getDoc(doc(db, "usuarios", cpf)).then(snap => {
      if (snap.exists()) setUsuario(snap.data());
    });
  }, []);

  return (
    <div className="dash-layout">
      <div className="dash-topbar">
        <div className="dash-brand">SalãoPro</div>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div className="dash-user">{usuario?.nome || "..."}</div>
          <button className="btn-logout" onClick={() => { localStorage.removeItem("salaopro_cpf"); navigate("/"); }}>Sair</button>
        </div>
      </div>
      <div className="dash-body">
        <div className="dash-sidebar">
          {[["Visão geral"],["Agenda"],["Clientes"],["Serviços"],["Caixa"],["Relatórios"]].map(([t]) => (
            <div key={t} className={`sidebar-link ${t==="Visão geral"?"active":""}`}>{t}</div>
          ))}
        </div>
        <div className="dash-content">
          <div className="page-title">Visão geral — Hoje</div>
          <div className="metrics">
            <div className="metric"><div className="metric-label">Agendamentos</div><div className="metric-value">12</div><div className="metric-delta">↑ 3 vs ontem</div></div>
            <div className="metric"><div className="metric-label">Receita</div><div className="metric-value">R$840</div><div className="metric-delta">↑ 18%</div></div>
            <div className="metric"><div className="metric-label">Novos clientes</div><div className="metric-value">2</div></div>
          </div>
          <div className="section-title">Próximos atendimentos</div>
          <div className="appt-list">
            {AGENDAMENTOS.map((a,i) => (
              <div className="appt-item" key={i}>
                <div className="appt-time">{a.hora}</div>
                <div className="appt-avatar">{a.iniciais}</div>
                <div className="appt-info"><div className="appt-name">{a.nome}</div><div className="appt-service">{a.servico}</div></div>
                <span className={`badge ${a.status==="Confirmado"?"badge-green":"badge-amber"}`}>{a.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}