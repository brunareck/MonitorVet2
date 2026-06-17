import { useState } from "react";
import { Toast } from "./components/UI";
import PetsPage from "./pages/PetsPage";
import MedicamentosPage from "./pages/MedicamentosPage";
import HistoricoPage from "./pages/HistoricoPage";
import Login from "./pages/Login";
import { getToken, logout } from "./seguranca/Autenticacao";
import 'bootstrap-icons/font/bootstrap-icons.css';
import Cadastro from "./pages/Cadastro";
import PerfilPage from "./pages/PerfilPage";


const TABS = [
  { id: "pets", label: "Pets" },
  { id: "medicamentos", label: "Medicamentos" },
  { id: "historico", label: "Histórico" },
  { id: "perfil", label: "Meu Perfil" },
];

export default function App() {
  const [tab, setTab] = useState("pets");
  const [toastMsg, setToastMsg] = useState("");
  const [toastType, setToastType] = useState("success");
  const [tela, setTela] = useState("login");


  const [logado, setLogado] = useState(
    getToken() !== null
  );

  const toast = (msg, type = "success") => {
    setToastMsg(msg);
    setToastType(type);
  };

  if (!logado) {

    if (tela === "cadastro") {
      return (
        <Cadastro
          voltar={() => setTela("login")}
        />
      );
    }

    return (
      <Login
        onLogin={() => setLogado(true)}
        abrirCadastro={() => setTela("cadastro")}
      />
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&display=swap');

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: 'Sora', -apple-system, sans-serif;
          background: #f4f6fb;
        }

        @keyframes slideUp {
          from {
            transform: translateY(20px);
            opacity: 0;
          }

          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(.97);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        input:focus,
        select:focus {
          border-color: #4361ee !important;
          box-shadow: 0 0 0 3px #4361ee22;
        }
      `}</style>

      <header
        style={{
          background: "#1a1a2e",
          color: "#fff",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 60,
          boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span style={{ fontWeight: 700, fontSize: 18 }}>
            MonitorVet
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12
            }}
          >
            <span
              style={{
                fontSize: 12,
                color: "#aaa"
              }}
            >
              Clínica Veterinária
            </span>

            <button
              onClick={() => {
                logout();
                setLogado(false);
              }}
              style={{
                background: "#d62828",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                padding: "8px 12px",
                cursor: "pointer"
              }}
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <nav
        style={{
          background: "#fff",
          borderBottom: "1px solid #eee",
          display: "flex",
          padding: "0 24px",
        }}
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              background: "none",
              border: "none",
              padding: "14px 18px",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 600,
              color: tab === t.id ? "#4361ee" : "#666",
              borderBottom:
                tab === t.id
                  ? "2.5px solid #4361ee"
                  : "2.5px solid transparent",
            }}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main
        style={{
          maxWidth: 760,
          margin: "0 auto",
          padding: "28px 20px",
        }}
      >
        {tab === "pets" && (
          <PetsPage toast={toast} />
        )}

        {tab === "medicamentos" && (
          <MedicamentosPage toast={toast} />
        )}

        {tab === "historico" && (
          <HistoricoPage toast={toast} />
        )}

        {tab === "perfil" && (
          <PerfilPage toast={toast} />
        )}
      </main>

      <Toast
        msg={toastMsg}
        type={toastType}
        onClose={() => setToastMsg("")}
      />
    </>
  );
}