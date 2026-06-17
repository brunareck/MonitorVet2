import { getToken, logout } from "../seguranca/Autenticacao";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:3002";

/**
 * Headers padrão da requisição
 */
const headers = () => {
  const token = getToken();

  return {
    "Content-Type": "application/json",
    authorization: token ? token : "",
  };
};

/**
 * Trata respostas da API
 */
const tratarResposta = async (response) => {
  let data = null;

  try {
    data = await response.json();
  } catch (e) {
    data = {};
  }

  // 🔴 TOKEN EXPIRADO OU INVÁLIDO
  if (response.status === 401) {
    logout();

    alert("Sessão expirada. Faça login novamente.");

    window.location.href = "/";
    return data;
  }

  // 🔴 SEM PERMISSÃO (ADMIN)
  if (response.status === 403) {
    alert("Acesso negado: apenas administradores podem executar esta ação.");
    return data;
  }

  return data;
};

/**
 * API central
 */
const api = {
  get: (path) =>
    fetch(`${API_URL}${path}`, {
      method: "GET",
      headers: headers(),
    }).then(tratarResposta),

  post: (path, body) =>
    fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify(body),
    }).then(tratarResposta),

  put: (path, body) =>
    fetch(`${API_URL}${path}`, {
      method: "PUT",
      headers: headers(),
      body: JSON.stringify(body),
    }).then(tratarResposta),

  delete: (path) =>
    fetch(`${API_URL}${path}`, {
      method: "DELETE",
      headers: headers(),
    }).then(tratarResposta),
};

export default api;