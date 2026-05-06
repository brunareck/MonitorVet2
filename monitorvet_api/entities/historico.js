class Historico {
    constructor(id, petId, medicamentoId, data, dosagem) {
        this.id = id;
        this.petId = petId;
        this.medicamentoId = medicamentoId;
        this.data = data;
        this.dosagem = dosagem;
    }
}

module.exports = Historico;