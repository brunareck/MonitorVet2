const APP = "monitorvet";

export const gravaAutenticacao = (dados) => {

     console.log("LOGIN RECEBIDO:", dados);


    localStorage.setItem(
        APP + "/auth",
        JSON.stringify(dados)
    );

    const payload = JSON.parse(
        atob(dados.token.split(".")[1])
    );

    localStorage.setItem(
        APP + "/usuario",
        JSON.stringify(payload.usuario)
    );
};

export const getToken = () => {

    const auth = localStorage.getItem(
        APP + "/auth"
    );

    if (!auth) {
        return null;
    }

    const dados = JSON.parse(auth);

    return dados.token;
};

export const getUsuario = () => {

    const usuario = localStorage.getItem(
        APP + "/usuario"
    );

    if (!usuario) {
        return null;
    }

    return JSON.parse(usuario);
};

export const isAdmin = () => {

    const usuario = getUsuario();

    return usuario?.tipo === "A";
};

export const logout = () => {

    localStorage.removeItem(
        APP + "/auth"
    );

    localStorage.removeItem(
        APP + "/usuario"
    );
};