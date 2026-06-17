import { useEffect, useState } from "react";
import api from "../services/api";
import { Btn, Field, Card, inputStyle } from "../components/UI";

export default function PerfilPage({ toast }) {

  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
    senha: ""
  });

useEffect(() => {
    api.get("/usuario").then((dados) => {

    console.log("Dados recebidos:", dados);


      setForm({
        nome: dados.nome || "",
        email: dados.email || "",
        telefone: dados.telefone || "",
        senha: ""
      });

    });
  }, []);

  const salvar = async () => {

    const resposta = await api.put(
      "/usuario",
      {
        nome: form.nome,
        telefone: form.telefone,
        senha: form.senha
      }
    );

    if (resposta.status === "success") {
      toast(
        "Dados atualizados!",
        "success"
      );
    } else {
      toast(
        resposta.message,
        "error"
      );
    }
  };

  return (
    <Card>

      <h2>Meu Perfil</h2>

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
          value={form.email}
          disabled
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

      <Field label="Nova Senha">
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

      <Btn onClick={salvar}>
        Salvar Alterações
      </Btn>

    </Card>
  );
}