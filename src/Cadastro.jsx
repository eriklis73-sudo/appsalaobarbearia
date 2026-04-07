import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { doc, setDoc, query, collection, where, getDocs } from "firebase/firestore";
import { db } from "./firebase";
import { COUNTRIES, formatPhone } from "./validators";

export default function Cadastro() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const cpf = state?.cpf || "";
  const [step, setStep] = useState(1);
  const [nome, setNome] = useState("");
  const [nascimento, setNascimento] = useState("");
  const [pais, setPais] = useState(COUNTRIES[0]);
  const [celular, setCelular] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handlePaisChange(e) {
    const found = COUNTRIES.find(c => c.code === e.target.value);
    setPais(found);
    setCelular("");
  }

  async function handleFinalizar() {
    setError("");
    setLoading(true);
    const celularFull = pais.ddi + celular;
    try {
      const q = query(collection(db, "usuarios"), where("celular", "==", celularFull));
      const snap = await getDocs(q);
      if (!snap.empty) {
        setError("Este número de celular já está vinculado a outro CPF.");
        setLoading(false);
        return;
      }
      await setDoc(doc(db, "usuarios", cpf), {
        cpf, nome, nascimento,
        celular: celularFull,
        pais: pais.code,
        criadoEm: new Date().toISOString(),
      });
      localStorage.setItem("salaopro_cpf", cpf);
      navigate("/sucesso", { state: { nome, cpf, celular: celularFull } });
    } catch (err) {
      setError("Erro ao salvar. Tente novamente.");
    }
    setLoading(false);
  }

  return (
    <div className="app-center">
      <div className="card">
        <div className="card-header-dark">
          <div className="card-title">Criar conta</div>
          <div className="card-subtitle">Passo {step} de 3</div>
        </div>
        <div className="card-body">
          <div className="step-bar">
            {[1,2,3].map(n => <div key={n} className={`step-seg ${n <= step ? "active" : ""}`} />)}
          </div>
          {step === 1 && (
            <>
              <div className="field">
                <label>Nome completo</label>
                <input type="text" placeholder="Seu nome completo" value={nome} onChange={e => setNome(e.target.value)} autoFocus />
              </div>
              <div className="field">
                <label>Data de nascimento</label>
                <input type="date" value={nascimento} onChange={e => setNascimento(e.target.value)} />
              </div>
              <button className="btn btn-dark" disabled={!nome.trim() || !nascimento} onClick={() => setStep(2)}>Próximo</button>
            </>
          )}
          {step === 2 && (
            <>
              <div className="field">
                <label>País</label>
                <select value={pais.code} onChange={handlePaisChange}>
                  {COUNTRIES.map(c => <option key={c.code} value={c.code}>{c.name} ({c.ddi})</option>)}
                </select>
              </div>
              <div className="field">
                <label>Celular</label>
                <div className="field-row">
                  <div className="field-ddi">{pais.ddi}</div>
                  <input type="tel" placeholder={pais.mask} value={celular} onChange={e => setCelular(formatPhone(e.target.value, pais.digits))} />
                </div>
                <div className="field-hint">Este número só pode ser vinculado a um único CPF</div>
              </div>
              {error && <div className="alert alert-error">{error}</div>}
              <button className="btn btn-dark" disabled={celular.length < pais.digits - 1 || loading} onClick={() => setStep(3)}>Revisar cadastro</button>
              <div className="link-row"><button onClick={() => setStep(1)}>Voltar</button></div>
            </>
          )}
          {step === 3 && (
            <>
              <div className="summary-box">
                <strong style={{color:"var(--black)",display:"block",marginBottom:6}}>Resumo</strong>
                CPF: {cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4")}<br/>
                Nome: {nome}<br/>
                Celular: {pais.ddi} {celular}
              </div>
              {error && <div className="alert alert-error">{error}</div>}
              <button className="btn btn-dark" disabled={loading} onClick={handleFinalizar}>
                {loading ? "Salvando..." : "Confirmar e criar conta"}
              </button>
              <div className="link-row"><button onClick={() => setStep(2)}>Voltar</button></div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}