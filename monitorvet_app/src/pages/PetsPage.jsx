import { useState, useEffect } from "react";
import api from "../services/api";
import { Btn, Card, Tag, Field, Loader, Empty, Modal, PageHeader, inputStyle } from "../components/UI";
import { isAdmin } from "../seguranca/Autenticacao";

const ESPECIES = ["Cachorro", "Gato", "Ave", "Coelho", "Réptil", "Peixe", "Outro"];

export default function PetsPage({ toast }) {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ nome: "", especie: "", idade: "" });

  const load = () => {
    setLoading(true);
    api.get("/pets").then((d) => {
      setPets(Array.isArray(d) ? d : []);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const openAdd = () => {
    setForm({ nome: "", especie: "", idade: "" });
    setModal("add");
  };

  const openEdit = (p) => {
    setForm({ ...p, idade: String(p.idade) });
    setModal(p);
  };

  const save = async () => {
    if (!form.nome || !form.especie || form.idade === "")
      return toast("Preencha todos os campos.", "error");

    const body = { ...form, idade: parseInt(form.idade) };

    if (modal === "add") {
      const r = await api.post("/pets", body);
      if (r.status === "success") { toast("Pet adicionado!", "success"); load(); setModal(null); }
      else toast(r.message, "error");
    } else {
      const r = await api.put("/pets", { id: modal.id, ...body });
      if (r.status === "success") { toast("Pet atualizado!", "success"); load(); setModal(null); }
      else toast(r.message, "error");
    }
  };

  const remove = async (id, nome) => {
    if (!window.confirm(`Excluir ${nome}?`)) return;
    const r = await api.delete(`/pets/${id}`);
    if (r.status === "success") { toast("Pet excluído!", "success"); load(); }
    else toast(r.message, "error");
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <>
      <PageHeader title= "Pets" onAdd={openAdd} />
      {loading ? <Loader /> : (
        <div style={{ display: "grid", gap: 12 }}>
          {pets.length === 0 && <Empty msg="Nenhum pet cadastrado ainda." />}
          {pets.map((p) => (
            <Card key={p.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: "#1a1a2e" }}>{p.nome}</div>
                  <div style={{ fontSize: 13, color: "#666", marginTop: 4, display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <Tag color="#4361ee">{p.especie}</Tag>
                    <span style={{ lineHeight: "22px" }}>{p.idade} {p.idade === 1 ? "ano" : "anos"}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
  <Btn small color="#f77f00" onClick={() => openEdit(p)}>
    <i className="bi bi-pencil"></i>
  </Btn>

  {isAdmin() && (
    <Btn
      small
      color="#d62828"
      onClick={() => remove(p.id, p.nome)}
    >
      <i className="bi bi-trash3"></i>
    </Btn>
  )}
</div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {modal !== null && (
        <Modal title={modal === "add" ? "Adicionar Pet" : "Editar Pet"} onClose={() => setModal(null)}>
          <Field label="Nome">
            <input style={inputStyle} value={form.nome} onChange={set("nome")} placeholder="Nome do pet" />
          </Field>
          <Field label="Espécie">
            <select style={inputStyle} value={form.especie} onChange={set("especie")}>
              <option value="">Selecione</option>
              {ESPECIES.map((e) => <option key={e}>{e}</option>)}
            </select>
          </Field>
          <Field label="Idade (anos)">
            <input style={inputStyle} type="number" min="0" value={form.idade} onChange={set("idade")} placeholder="Ex: 3" />
          </Field>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
            <Btn color="#aaa" onClick={() => setModal(null)}>Cancelar</Btn>
            <Btn onClick={save}>Salvar</Btn>
          </div>
        </Modal>
      )}
    </>
  );
}