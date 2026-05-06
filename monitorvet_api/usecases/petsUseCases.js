const { pool } = require('../config');
const Pets = require('../entities/pets');

const getPetsDB = async () => {
    try {    
        // 1. Mudamos de 'codigo' para 'id' e garantimos que pegamos tudo
        const { rows } = await pool.query('SELECT * FROM pets ORDER BY nome');
        // 2. Passamos todos os parâmetros para a classe Pets: id, nome, especie, idade
        return rows.map((pet) => new Pets(pet.id, pet.nome, pet.especie, pet.idade));        
    } catch (err) {
        throw "Erro : " + err;
    }
}

const addPetDB = async (body) => {
    try {
        // 3. Incluímos especie e idade na desestruturação
        const { nome, especie, idade } = body;
        // 4. Corrigimos o INSERT para incluir todos os campos e retornar 'id'
        const results = await pool.query(
            `INSERT INTO pets (nome, especie, idade) VALUES ($1, $2, $3) RETURNING id, nome, especie, idade`, 
            [nome, especie, idade]
        );
        const pet = results.rows[0];
        return new Pets(pet.id, pet.nome, pet.especie, pet.idade);
    } catch (err) {
        throw "Erro ao inserir pet : " + err;
    }
}

const updatePetDB = async (body) => {
    try {
        // 5. Mudamos 'codigo' para 'id'
        const { id, nome, especie, idade } = body;
        const results = await pool.query(
            `UPDATE pets SET nome = $1, especie = $2, idade = $3 WHERE id = $4 RETURNING id, nome, especie, idade`, 
            [nome, especie, idade, id]
        );
        if (results.rowCount === 0) throw `Nenhum pet encontrado com o ID: ${id}`;
        const pet = results.rows[0];
        return new Pets(pet.id, pet.nome, pet.especie, pet.idade);
    } catch (err) {
        throw "Erro ao atualizar pet : " + err;
    }
}

const deletePetDB = async (id) => {
    try {
        // 6. Mudamos a cláusula WHERE para 'id'
        const results = await pool.query(`DELETE FROM pets WHERE id = $1 RETURNING id`, [id]);
        if (results.rowCount === 0) throw `Nenhum pet encontrado com o ID: ${id}`;
        return "Pet deletado com sucesso!";
    } catch (err) {
        throw "Erro ao deletar pet : " + err;
    }
}

const getPetByIdDB = async (id) => {
    try {
        // 7. Buscamos por 'id'
        const { rows } = await pool.query('SELECT * FROM pets WHERE id = $1', [id]);
        if (rows.length === 0) throw `Nenhum pet encontrado com o ID: ${id}`;
        else {
            const pet = rows[0];
            return new Pets(pet.id, pet.nome, pet.especie, pet.idade);
        }
    } catch (err) {
        throw "Erro : " + err;
    }
}

module.exports = {
    getPetsDB,
    addPetDB,
    updatePetDB,
    deletePetDB,
    getPetByIdDB
};