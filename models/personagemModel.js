// models/personagemModel.js

let lista = [
  { nome: 'Rick Sanchez', imagem: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg' },
  { nome: 'Morty Smith', imagem: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg' },
  { nome: 'Summer Smith', imagem: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg' },
  { nome: 'Beth Smith', imagem: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg' }
];

function getAll() {
  return lista;
}

function getById(id) {
  return lista[id - 1];
}

function add(personagem) {
  lista.push(personagem);
  return personagem;
}

function update(id, personagem) {
  lista[id - 1] = personagem;
  return personagem;
}

function remove(id) {
  const personagemRemovido = lista[id - 1];
  lista.splice(id - 1, 1);
  return personagemRemovido;
}

function exists(id) {
  return !!lista[id - 1];
}

module.exports = {
  getAll,
  getById,
  add,
  update,
  remove,
  exists
};
