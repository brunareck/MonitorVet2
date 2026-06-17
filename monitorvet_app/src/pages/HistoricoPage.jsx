import { useState, useEffect } from "react";
import api from "../services/api";
import { Btn, Card, Tag, Field, Loader, Empty, Modal, PageHeader, inputStyle } from "../components/UI";
import { isAdmin } from "../seguranca/Autenticacao";


const emptyForm = { descricao: "", data: "", pet_id: "", medicamento_id: "", dosagem: "" };

export default function HistoricoPage({ toast }) {
  const [hist, setHist] = useState([]);
  const [pets, setPets] = useState([]);
  const [meds, setMeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = () => {
    setLoading(true);
    Promise.all([
      api.get("/historico"),
      api.get("/pets"),
      api.get("/medicamentos"),
    ]).then(([h, p, m]) => {
      setHist(Array.isArray(h) ? h : []);
      setPets(Array.isArray(p) ? p : []);
      setMeds(Array.isArray(m) ? m : []);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const formatDate = (d) => {
    if (!d) return "";
    return new Date(d).toLocaleDateString("pt-BR");
  };

  const openAdd = () => {
    setForm(emptyForm);
    setModal("add");
  };

  const openEdit = (h) => {
    setForm({
      descricao: h.descricao,
      data: h.data ? h.data.substring(0, 10) : "",
      pet_id: h.pet_id ? String(h.pet_id) : "",
      medicamento_id: h.medicamento_id ? String(h.medicamento_id) : "",
      dosagem: String(h.dosagem),
    });

    setModal(h);
  };

  const save = async () => {
    if (!form.descricao || !form.data || !form.pet_id || !form.medicamento_id || form.dosagem === "")
      return toast("Preencha todos os campos.", "error");

    const body = {
      ...form,
      pet_id: parseInt(form.pet_id),
      medicamento_id: parseInt(form.medicamento_id),
      dosagem: parseInt(form.dosagem),
    };

    if (modal === "add") {
      const r = await api.post("/historico", body);
      if (r.status === "success") { toast("Histórico adicionado!", "success"); load(); setModal(null); }
      else toast(r.message, "error");
    } else {
      const r = await api.put("/historico", { id: modal.id, ...body });
      if (r.status === "success") { toast("Histórico atualizado!", "success"); load(); setModal(null); }
      else toast(r.message, "error");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Excluir este registro?")) return;
    const r = await api.delete(`/historico/${id}`);
    if (r.status === "success") { toast("Registro excluído!", "success"); load(); }
    else toast(r.message, "error");
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <>
      <PageHeader title="Histórico de Saúde" onAdd={openAdd} />
      {loading ? <Loader /> : (
        <div style={{ display: "grid", gap: 12 }}>
          {hist.length === 0 && <Empty msg="Nenhum registro no histórico." />}
          {hist.map((h) => (
            <Card key={h.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#1a1a2e", marginBottom: 8 }}>
                    {h.descricao}
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <Tag color="#4361ee">{h.pet_nome}</Tag>
                    <Tag color="#2d6a4f">{h.medicamento_nome}</Tag>
                    <Tag color="#6d2f80">Dose: {h.dosagem}ml</Tag>
                    <Tag color="#888">{formatDate(h.data)}</Tag>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, marginLeft: 12 }}>
                  <Btn small color="#f77f00" onClick={() => openEdit(h)}><i className="bi bi-pencil"></i></Btn>
                  {isAdmin() && (
                    <Btn
                      small
                      color="#d62828"
                      onClick={() => remove(h.id)}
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
          title={modal === "add" ? "Novo Registro" : "Editar Registro"}
          onClose={() => setModal(null)}
        >
          <Field label="Descrição">
            <input style={inputStyle} value={form.descricao} onChange={set("descricao")} placeholder="Ex: Vacinação anual" />
          </Field>
          <Field label="Data">
            <input style={inputStyle} type="date" value={form.data} onChange={set("data")} />
          </Field>
          <Field label="Pet">
            <select style={inputStyle} value={form.pet_id} onChange={set("pet_id")}>
              <option value="">Selecione o pet</option>
              {pets.map((p) => (<option key={p.id} value={String(p.id)}>{p.nome}</option>))}
            </select>
          </Field>
          <Field label="Medicamento">
            <select style={inputStyle} value={form.medicamento_id} onChange={set("medicamento_id")}>
              <option value="">Selecione o medicamento</option>
              {meds.map((m) => <option key={m.id} value={String(m.id)}>{m.nome_remedio}</option>)}
            </select>
          </Field>
          <Field label="Dosagem (ml)">
            <input style={inputStyle} type="number" min="0" value={form.dosagem} onChange={set("dosagem")} placeholder="Ex: 5" />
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