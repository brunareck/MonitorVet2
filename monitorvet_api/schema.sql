-- MonitorVet - Schema
-- Execute este script para criar as tabelas necessárias para o MonitorVet.

CREATE TABLE pets (
   id SERIAL NOT NULL PRIMARY KEY,
   nome VARCHAR(40) NOT NULL,
   especie VARCHAR(40) NOT NULL,
   idade INTEGER NOT NULL CHECK (idade >= 0)
);

CREATE TABLE medicamentos (
   id SERIAL NOT NULL PRIMARY KEY,
   nome_remedio VARCHAR(50) NOT NULL
);

CREATE TABLE historico_saude (
   id SERIAL NOT NULL PRIMARY KEY,
   descricao VARCHAR(100) NOT NULL,
   data DATE NOT NULL,
   pet_id INTEGER NOT NULL,
   medicamento_id INTEGER NOT NULL,
   dosagem INTEGER NOT NULL,
   CHECK (dosagem >= 0),
   FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
   FOREIGN KEY (medicamento_id) REFERENCES medicamentos(id) ON DELETE CASCADE
);

CREATE TABLE usuarios (
   email VARCHAR (50) NOT NULL PRIMARY KEY,
   senha VARCHAR (20) NOT NULL,
   tipo CHAR (1) NOT NULL,
   CHECK (tipo = 'A' OR tipo = 'U'),
   telefone VARCHAR (14) NOT NULL,
   nome VARCHAR (50) NOT NULL
);

-- Dados de exemplo
INSERT INTO pets (nome, especie, idade) VALUES 
  ('Meg', 'Cachorro', 3),
  ('Maya', 'Gato', 5),
  ('Zeca', 'Cachorro', 2);

INSERT INTO medicamentos (nome_remedio) VALUES 
  ('Vermífugo'),
  ('Vacina'),
  ('Antiparasitário');

INSERT INTO historico_saude (descricao, data, pet_id, medicamento_id, dosagem) VALUES 
  ('Polivalente', '2026-03-17', 3, 2, 1),
  ('Vermivet', '2026-04-02', 1, 1, 1),
  ('Nexgard', '2026-04-12', 2, 3, 1);

  INSERT INTO usuarios (email, senha, tipo, telefone, nome) VALUES 
  ('bruna@monitorvet.com', 'senha123', 'A', '11987654321', 'Bruna');
