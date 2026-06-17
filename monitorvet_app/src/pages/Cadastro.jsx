import { useState } from "react";
import api from "../services/api";
import {
  Card,
  Field,
  Btn,
  inputStyle
} from "../components/UI";

export default function Cadastro({ voltar }) {

  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
    senha: ""
  });

  const cadastrar = async (e) => {
    e.preventDefault();

    try {

      const resposta = await api.post(
        "/cadastrar",
        {
          ...form,
          tipo: "U"
        }
      );

      if (
        resposta.status === "sucesso" ||
        resposta.status === "success"
      ) {
        alert("Usuário cadastrado com sucesso!");
        voltar();
      } else {
        alert(resposta.message);
      }

    } catch (err) {
      alert("Erro ao cadastrar usuário");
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
      }}
    >
      <div
        style={{
          width: 450
        }}
      >
        <Card>

          <h2
            style={{
              marginBottom: 25,
              color: "#1a1a2e"
            }}
          >
            Cadastro de Usuário
          </h2>

          <form onSubmit={cadastrar}>

            <Field label="Nome">
              <input
                style={inputStyle}
                value={form.nome}
                onChange={(e) =>
                  setForm({
                    ...form,
                    nome: e.target.value
                  })
                }
              />
            </Field>

            <Field label="Email">
              <input
                style={inputStyle}
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value
                  })
                }
              />
            </Field>

            <Field label="Telefone">
              <input
                style={inputStyle}
                value={form.telefone}
                onChange={(e) =>
                  setForm({
                    ...form,
                    telefone: e.target.value
                  })
                }
              />
            </Field>

            <Field label="Senha">
              <input
                type="password"
                style={inputStyle}
                value={form.senha}
                onChange={(e) =>
                  setForm({
                    ...form,
                    senha: e.target.value
                  })
                }
              />
            </Field>

            <div
              style={{
                display: "flex",
                gap: 10,
                marginTop: 20
              }}
            >
              <Btn>
                Criar Conta
              </Btn>

              <Btn
                color="#6c757d"
                onClick={voltar}
              >
                Voltar
              </Btn>
            </div>

          </form>

        </Card>
      </div>
    </div>
  );
}