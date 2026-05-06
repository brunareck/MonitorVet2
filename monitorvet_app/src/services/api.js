const API_URL = `${process.env.REACT_APP_ENDERECO_API}` || "https://monitorvet2.onrender.com";

const api = {
  get: (path) =>
    fetch(`${API_URL}${path}`).then((r) => r.json()),

  post: (path, body) =>
    fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then((r) => r.json()),

  put: (path, body) =>
    fetch(`${API_URL}${path}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then((r) => r.json()),

  delete: (path) =>
    fetch(`${API_URL}${path}`, { method: "DELETE" }).then((r) => r.json()),
};

export default api;