const { pool } = require('../config');
const Historico = require('../entities/historico');

const getHistoricoDB = async () => {
    try {
        const { rows } = await pool.query(`
            SELECT 
                h.id, 
                h.descricao, 
                h.data, 
                h.dosagem,
                p.nome as pet_nome,
                m.nome_remedio as medicamento_nome
            FROM historico_saude h
            JOIN pets p ON h.pet_id = p.id
            JOIN medicamentos m ON h.medicamento_id = m.id
            ORDER BY h.data DESC`);
        return rows;
    } catch (err) {
        throw "Erro ao buscar histórico: " + err;
    }
}

const addHistoricoDB = async (body) => {
    try {
        const { descricao, data, pet_id, medicamento_id, dosagem } = body;
        const results = await pool.query(
            `INSERT INTO historico_saude (descricao, data, pet_id, medicamento_id, dosagem) 
             VALUES ($1, $2, $3, $4, $5) 
             RETURNING id, descricao, data, pet_id, medicamento_id, dosagem`,
            [descricao, data, pet_id, medicamento_id, dosagem]
        );
        return results.rows[0];
    } catch (err) {
        throw "Erro ao inserir no histórico: " + err;
    }
}

const updateHistoricoDB = async (body) => {
    try {
        const { id, descricao, data, pet_id, medicamento_id, dosagem } = body;
        const results = await pool.query(
            `UPDATE historico_saude 
             SET descricao = $1, data = $2, pet_id = $3, medicamento_id = $4, dosagem = $5 
             WHERE id = $6 
             RETURNING id, descricao, data, pet_id, medicamento_id, dosagem`,
            [descricao, data, pet_id, medicamento_id, dosagem, id]
        );
        if (results.rowCount === 0) throw `Nenhum registro encontrado com o ID: ${id}`;
        return results.rows[0];
    } catch (err) {
        throw "Erro ao atualizar histórico: " + err;
    }
}

const deleteHistoricoDB = async (id) => {
    try {
        const results = await pool.query(`DELETE FROM historico_saude WHERE id = $1 RETURNING id`, [id]);
        if (results.rowCount === 0) throw `Nenhum registro encontrado com o ID: ${id}`;
        return "Registro de histórico deletado com sucesso!";
    } catch (err) {
        throw "Erro ao deletar histórico: " + err;
    }
}

const getHistoricoByIdDB = async (id) => {
    try {
        const { rows } = await pool.query('SELECT * FROM historico_saude WHERE id = $1', [id]);
        if (rows.length === 0) throw `Nenhum registro encontrado com o ID: ${id}`;
        return rows[0];
    } catch (err) {
        throw "Erro ao buscar registro: " + err;
    }
}

module.exports = {
    getHistoricoDB,
    addHistoricoDB,
    updateHistoricoDB,
    deleteHistoricoDB,
    getHistoricoByIdDB
};