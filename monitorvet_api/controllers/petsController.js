const { getPetsDB, addPetDB, updatePetDB, deletePetDB, getPetByIdDB } = require('../usecases/petsUseCases')

const getPets = async (request, response) => {
    await getPetsDB()
        .then(data => response.status(200).json(data))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao consultar os pets: ' + err
        }));
}

const addPets = async (request, response) => {
    await addPetDB(request.body)
        .then(data => response.status(201).json({status: "success", message: "Pet adicionado com sucesso!", objeto: data}))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao adicionar o pet: ' + err
        }));
}


const updatePets = async (request, response) => {
    await updatePetDB(request.body)
        .then(data => response.status(200).json({status: "success", message: "Pet atualizado com sucesso!", objeto: data}))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao atualizar o pet: ' + err
        }));
}

const deletePet = async (request, response) => {
    const { id } = request.params;
    await deletePetDB(id)
        .then(message => response.status(200).json({status: "success", message}))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao deletar o pet: ' + err
        }));
}

const getPetsById = async (request, response) => {
    await getPetByIdDB(parseInt(request.params.id))
        .then(data => response.status(200).json({data}))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao buscar o pet: ' + err
        }));
}

module.exports = {
    getPets,
    addPets,
    updatePets,
    deletePet,
    getPetsById
}