import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Sucesso() {
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <div className="app-center">
      <div className="card">
        <div className="card-body" style={{ textAlign: "center", paddingTop: 32 }}>
          <div className="success-circle">
            <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
          </div>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>
            Conta criada!
          </h2>
          <p style={{ fontSize: 13, color: "var(--gray-600)", lineHeight: 1.6, marginBottom: 22 }}>
            Bem-vindo ao SalãoPro, <strong>{state?.nome}</strong>.<br />
            Seu cadastro foi concluído com sucesso.
          </p>

          <div className="summary-box" style={{ textAlign: "left" }}>
            <strong style={{ color: "var(--gray-600)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Dados cadastrados
            </strong>
            <div style={{ marginTop: 8 }}>
              CPF: {state?.cpf?.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4")}<br />
              Nome: {state?.nome}<br />
              Celular: {state?.celular}
            </div>
          </div>

          <button
            className="btn btn-dark"
            onClick={() => navigate("/dashboard")}
          >
            Acessar o painel
          </button>
        </div>
      </div>
    </div>
  );
}
