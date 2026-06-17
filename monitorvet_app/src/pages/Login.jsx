import { useState } from "react";
import { gravaAutenticacao } from "../seguranca/Autenticacao";
import { Btn, Field, inputStyle } from "../components/UI";
import { isAdmin } from "../seguranca/Autenticacao";

export default function Login({ onLogin, abrirCadastro }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const fazerLogin = async (e) => {
    e.preventDefault();

    try {
      const resposta = await fetch(
        "http://localhost:3002/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            senha,
          }),
        }
      );
      

      const json = await resposta.json();

      if (json.auth) {
        gravaAutenticacao(json);
        onLogin();
      } else {
        alert(json.message);
      }
    } catch (erro) {
      alert("Erro ao conectar com o servidor.");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f6fb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Sora', sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          width: "100%",
          maxWidth: 420,
          padding: 36,
          borderRadius: 16,
          boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
          border: "1px solid #eee",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <h1
            style={{
              margin: 0,
              color: "#1a1a2e",
              fontSize: 28,
            }}
          >
            MonitorVet
          </h1>

          <p
            style={{
              marginTop: 8,
              color: "#777",
              fontSize: 14,
            }}
          >
            Clínica Veterinária
          </p>
        </div>

        <form onSubmit={fazerLogin}>
          <Field label="Email">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Digite seu email"
              style={inputStyle}
            />
          </Field>

          <Field label="Senha">
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Digite sua senha"
              style={inputStyle}
            />
          </Field>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              marginTop: 20,
            }}
          >
            <Btn>
              Entrar
            </Btn>

            <Btn
              color="#6c757d"
              onClick={abrirCadastro}
            >
              Criar Conta
            </Btn>
          </div>
        </form>
      </div>
    </div>
  );
}