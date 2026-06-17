import { useState, useEffect } from "react";
import api from "../services/api";
import { Btn, Card, Field, Loader, Empty, Modal, PageHeader, inputStyle } from "../components/UI";
import { isAdmin } from "../seguranca/Autenticacao";


export default function MedicamentosPage({ toast }) {
  const [meds, setMeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ nome_remedio: "" });

  const load = () => {
    setLoading(true);
    api.get("/medicamentos").then((d) => {
      setMeds(Array.isArray(d) ? d : []);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const openAdd = () => {
    setForm({ nome_remedio: "" });
    setModal("add");
  };

  const openEdit = (m) => {
    setForm({ nome_remedio: m.nome_remedio });
    setModal(m);
  };

  const save = async () => {
    if (!form.nome_remedio) return toast("Informe o nome do medicamento.", "error");

    if (modal === "add") {
      const r = await api.post("/medicamentos", form);
      if (r.status === "success") { toast("Medicamento adicionado!", "success"); load(); setModal(null); }
      else toast(r.message, "error");
    } else {
      const r = await api.put("/medicamentos", { id: modal.id, ...form });
      if (r.status === "success") { toast("Medicamento atualizado!", "success"); load(); setModal(null); }
      else toast(r.message, "error");
    }
  };

  const remove = async (id, nome) => {
    if (!window.confirm(`Excluir "${nome}"?`)) return;
    const r = await api.delete(`/medicamentos/${id}`);
    if (r.status === "success") { toast("Medicamento excluído!", "success"); load(); }
    else toast(r.message, "error");
  };

  return (
    <>
      <PageHeader title="Medicamentos" onAdd={openAdd} />

      {loading ? <Loader /> : (
        <div style={{ display: "grid", gap: 12 }}>
          {meds.length === 0 && <Empty msg="Nenhum medicamento cadastrado." />}
          {meds.map((m) => (
            <Card key={m.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 700, fontSize: 16, color: "#1a1a2e" }}>
                  {m.nome_remedio}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <Btn small color="#f77f00" onClick={() => openEdit(m)}><i className="bi bi-pencil"></i></Btn>

                  {isAdmin() && (
                    <Btn
                      small
                      color="#d62828"
                      onClick={() => remove(m.id, m.nome_remedio)}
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
        <Modal
          title={modal === "add" ? "Adicionar Medicamento" : "Editar Medicamento"}
          onClose={() => setModal(null)}
        >
          <Field label="Nome do Medicamento">
            <input
              style={inputStyle}
              value={form.nome_remedio}
              onChange={(e) => setForm({ nome_remedio: e.target.value })}
              placeholder="Ex: Vermífugo"
            />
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