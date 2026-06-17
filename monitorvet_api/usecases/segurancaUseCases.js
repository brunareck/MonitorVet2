const { pool } = require('../config')
const Usuario = require('../entities/usuario')

const autenticaUsuarioDB = async (body) => {
    try {           
        const { email, senha } = body
        const results = await pool.query(`SELECT * FROM usuarios WHERE email = $1 AND senha = $2`,
        [email, senha]);
        
        if (results.rowCount == 0) {
            throw "Usuário ou senha inválidos";
        }
        const usuario = results.rows[0];
        return new Usuario(usuario.email, usuario.tipo, usuario.telefone, usuario.nome);
    } catch (err) {
        throw "Erro ao autenticar o usuário: " + err;
    }    
}

const cadastrarUsuarioDB = async (body) => {
    try {
        const { email, senha, tipo, telefone, nome } = body;
        const results = await pool.query(
            `INSERT INTO usuarios (email, senha, tipo, telefone, nome) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [email, senha, tipo, telefone, nome]
        );
        return results.rows[0];
    } catch (err) {
        throw "Erro ao cadastrar o usuário: " + err;
    }
}

const atualizarUsuarioDB = async (
    email,
    body
) => {

    const { nome, telefone, senha } = body;

    const result = await pool.query(
        `UPDATE usuarios
         SET nome = $1,
             telefone = $2,
             senha = $3
         WHERE email = $4
         RETURNING *`,
        [
            nome,
            telefone,
            senha,
            email
        ]
    );

    return result.rows[0];
};

const getUsuarioDB = async (email) => {

    const result = await pool.query(
        `SELECT nome,
                email,
                telefone,
                tipo
         FROM usuarios
         WHERE email = $1`,
        [email]
    );

    return result.rows[0];
};

module.exports = {
    autenticaUsuarioDB, cadastrarUsuarioDB, atualizarUsuarioDB, getUsuarioDB
}