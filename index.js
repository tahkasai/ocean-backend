import express from 'express'

const app = express()

// Get TESTE
app.get('/', (req, res) => {
  res.send('Hello World!')
})

const lista = [
  { nome: 'Rick Sanchez', imagem: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg' },
  { nome: 'Morty Smith', imagem: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg' },
  { nome: 'Summer Smith', imagem: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg' },
  { nome: 'Beth Smith', imagem: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg' }
]

// GET read all
app.get('/personagens',(req, res) => {
  res.send(lista)
})

// GET read by id
app.get('/personagens/:id',(req, res) => {
  const id = req.params.id;

  // Validar se o ID é um número válido
  if (isNaN(id) || id <= 0) {
    return res.status(400).json({ erro: 'ID deve ser um número positivo' });
  }

  const personagem = lista[id - 1];

  // Validar se o personagem existe
  if (!personagem) {
    return res.status(404).json({ erro: 'Personagem não encontrado' });
  }

  res.send(personagem)
})

// POST create
app.use(express.json());

app.post('/personagens', (req, res) => {
  const { nome, imagem } = req.body;

  // Validar se nome foi fornecido
  if (!nome || typeof nome !== 'string' || nome.trim() === '') {
    return res.status(400).json({ erro: 'Nome é obrigatório e deve ser uma string não vazia' });
  }

  // Validar se imagem foi fornecida
  if (!imagem || typeof imagem !== 'string' || imagem.trim() === '') {
    return res.status(400).json({ erro: 'Imagem é obrigatória e deve ser uma URL válida' });
  }

  const novoPersonagem = {
    nome: nome.trim(),
    imagem: imagem.trim()
  };

  lista.push(novoPersonagem);

  res.status(201).json({
    mensagem: "Novo personagem foi adicionado com sucesso!",
    personagem: novoPersonagem,
    lista
  });
});

// PUT update
app.put('/personagens/:id',(req,res) => {
  const id = req.params.id
  const { nome: nomeAtualizado, imagem: imagemAtualizada } = req.body

  // Validar se o ID é um número válido
  if (isNaN(id) || id <= 0) {
    return res.status(400).json({ erro: 'ID deve ser um número positivo' });
  }

  // Validar se o personagem existe
  if (!lista[id - 1]) {
    return res.status(404).json({ erro: 'Personagem não encontrado' });
  }

  // Validar se nome foi fornecido
  if (!nomeAtualizado || typeof nomeAtualizado !== 'string' || nomeAtualizado.trim() === '') {
    return res.status(400).json({ erro: 'Nome é obrigatório e deve ser uma string não vazia' });
  }

  // Validar se imagem foi fornecida
  if (!imagemAtualizada || typeof imagemAtualizada !== 'string' || imagemAtualizada.trim() === '') {
    return res.status(400).json({ erro: 'Imagem é obrigatória e deve ser uma URL válida' });
  }

  lista[id-1] = {
    nome: nomeAtualizado.trim(),
    imagem: imagemAtualizada.trim()
  }

  res.status(200).json({
    mensagem: 'Nome e imagem atualizados com sucesso!',
    personagem: lista[id-1]
  })
})

// DELETE delete
app.delete('/personagens/:id',(req,res) => {
  const id = req.params.id

  // Validar se o ID é um número válido
  if (isNaN(id) || id <= 0) {
    return res.status(400).json({ erro: 'ID deve ser um número positivo' });
  }

  // Validar se o personagem existe
  if (!lista[id - 1]) {
    return res.status(404).json({ erro: 'Personagem não encontrado' });
  }

  const personagemRemovido = lista[id - 1];
  lista.splice(id-1,1)

  res.status(200).json({
    mensagem: "Personagem removido com sucesso!",
    personagem: personagemRemovido
  })
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
}) // o app.listen tem que ser a última coisa da aplicação

