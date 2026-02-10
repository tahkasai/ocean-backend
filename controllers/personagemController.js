// controllers/personagemController.js

const personagemModel = require('../models/personagemModel');

function validarPersonagem(nome, imagem) {
  if (!nome || typeof nome !== 'string' || nome.trim() === '') {
    return 'Nome é obrigatório e deve ser uma string não vazia';
  }
  if (!imagem || typeof imagem !== 'string' || imagem.trim() === '') {
    return 'Imagem é obrigatória e deve ser uma URL válida';
  }
  return null;
}

exports.getAll = (req, res) => {
  res.send(personagemModel.getAll());
};

exports.getById = (req, res) => {
  const id = req.params.id;
  if (isNaN(id) || id <= 0) {
    return res.status(400).json({ erro: 'ID deve ser um número positivo' });
  }
  const personagem = personagemModel.getById(id);
  if (!personagem) {
    return res.status(404).json({ erro: 'Personagem não encontrado' });
  }
  res.send(personagem);
};

exports.create = (req, res) => {
  const { nome, imagem } = req.body;
  const erro = validarPersonagem(nome, imagem);
  if (erro) {
    return res.status(400).json({ erro });
  }
  // Verifica se já existe personagem com o mesmo nome (case insensitive)
  const nomeTrim = nome.trim().toLowerCase();
  const imagemTrim = imagem.trim();
  const existeNome = personagemModel.getAll().some(p => p.nome.trim().toLowerCase() === nomeTrim);
  if (existeNome) {
    return res.status(400).json({ erro: 'Já existe um personagem com esse nome' });
  }
  // Verifica se já existe personagem com a mesma imagem
  const existeImagem = personagemModel.getAll().some(p => p.imagem.trim() === imagemTrim);
  if (existeImagem) {
    return res.status(400).json({ erro: 'Já existe um personagem com esse link de imagem' });
  }
  const novoPersonagem = {
    nome: nome.trim(),
    imagem: imagem.trim()
  };
  personagemModel.add(novoPersonagem);
  res.status(201).json({
    mensagem: 'Novo personagem foi adicionado com sucesso!',
    personagem: novoPersonagem,
    lista: personagemModel.getAll()
  });
};

exports.update = (req, res) => {
  const id = req.params.id;
  const { nome, imagem } = req.body;
  if (isNaN(id) || id <= 0) {
    return res.status(400).json({ erro: 'ID deve ser um número positivo' });
  }
  if (!personagemModel.exists(id)) {
    return res.status(404).json({ erro: 'Personagem não encontrado' });
  }
  const erro = validarPersonagem(nome, imagem);
  if (erro) {
    return res.status(400).json({ erro });
  }
  // Verifica se já existe personagem com o mesmo nome (case insensitive), exceto o próprio
  const nomeTrim = nome.trim().toLowerCase();
  const imagemTrim = imagem.trim();
  const existeNome = personagemModel.getAll().some((p, idx) => p.nome.trim().toLowerCase() === nomeTrim && (idx !== (id-1)));
  if (existeNome) {
    return res.status(400).json({ erro: 'Já existe um personagem com esse nome' });
  }
  // Verifica se já existe personagem com a mesma imagem, exceto o próprio
  const existeImagem = personagemModel.getAll().some((p, idx) => p.imagem.trim() === imagemTrim && (idx !== (id-1)));
  if (existeImagem) {
    return res.status(400).json({ erro: 'Já existe um personagem com esse link de imagem' });
  }
  const personagemAtualizado = {
    nome: nome.trim(),
    imagem: imagem.trim()
  };
  personagemModel.update(id, personagemAtualizado);
  res.status(200).json({
    mensagem: 'Nome e imagem atualizados com sucesso!',
    personagem: personagemAtualizado
  });
};

exports.remove = (req, res) => {
  const id = req.params.id;
  if (isNaN(id) || id <= 0) {
    return res.status(400).json({ erro: 'ID deve ser um número positivo' });
  }
  if (!personagemModel.exists(id)) {
    return res.status(404).json({ erro: 'Personagem não encontrado' });
  }
  const personagemRemovido = personagemModel.remove(id);
  res.status(200).json({
    mensagem: 'Personagem removido com sucesso!',
    personagem: personagemRemovido
  });
};
