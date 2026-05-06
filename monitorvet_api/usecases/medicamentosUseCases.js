const { pool } = require('../config');
const Medicamentos = require('../entities/medicamentos')

const getMedicamentosDB = async () => {
    try {    
        const { rows } = await pool.query('SELECT * FROM medicamentos ORDER BY nome_remedio');
        return rows.map((medicamento) => new Medicamentos(medicamento.id, medicamento.nome_remedio));        
    } catch (err) {
        throw "Erro : " + err;
    }
}


const addMedicamentoDB = async (body) => {
    try {
        const { nome_remedio } = body;
        const results = await pool.query(`INSERT INTO medicamentos (nome_remedio) VALUES ($1) RETURNING id, nome_remedio`, [nome_remedio]);
        const medicamento = results.rows[0];
        return new Medicamentos(medicamento.id, medicamento.nome_remedio);
    } catch (err) {
        throw "Erro ao inserir medicamento : " + err;
    }
}

const updateMedicamentoDB = async (body) => {
    try {
        const { id, nome_remedio } = body;
        const results = await pool.query(`UPDATE medicamentos SET nome_remedio = $1 WHERE id = $2 RETURNING id, nome_remedio`, [nome_remedio, id]);
        if (results.rowCount === 0) throw `Nenhum medicamento encontrado com o ID: ${id}`;
        const medicamento = results.rows[0];
        return new Medicamentos(medicamento.id, medicamento.nome_remedio);
    } catch (err) {
        throw "Erro ao atualizar medicamento : " + err;
    }
}

const deleteMedicamentoDB = async (id) => {
    try {
        const results = await pool.query(`DELETE FROM medicamentos WHERE id = $1 RETURNING id`, [id]);
        if (results.rowCount === 0) throw `Nenhum medicamento encontrado com o ID: ${id}`;
        return "Medicamento deletado com sucesso!";
    } catch (err) {
        throw "Erro ao deletar medicamento : " + err;
    }
}

const getMedicamentoByIdDB = async (id) => {
    try {
        const { rows } = await pool.query('SELECT * FROM medicamentos WHERE id = $1', [id]);
        if (rows.length === 0) throw `Nenhum medicamento encontrado com o ID: ${id}`;
        else {
            const medicamento = rows[0];
            return new Medicamentos(medicamento.id, medicamento.nome_remedio);
        }
    } catch (err) {
        throw "Erro : " + err;
    }
}
module.exports = {
    getMedicamentosDB,
    addMedicamentoDB,
    updateMedicamentoDB,
    deleteMedicamentoDB,
    getMedicamentoByIdDB
}