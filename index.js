import express from 'express'

const app = express()

// Get TESTE
app.get('/', (req, res) => {
  res.send('Hello World!')
})

const lista = ['Rick Sanchez','Morty Swith','Beth Smith']

// GET read all
app.get('/personagens',(req, res) => {
  res.send(lista)
})

// GET read by id
app.get('/personagens/:id',(req, res) => {
  const id = req.params.id;

  const personagem = lista[id - 1]

  res.send(personagem)
})

// POST create
app.use(express.json());

app.post('/personagens', (req, res) => {
  const novoPersonagem = req.body.nome;

  lista.push(novoPersonagem);

  res.status(201).json({
    mensagem: "Novo personagem foi adicionado com sucesso!",
    lista
  });
});

// PUT update
app.put('/personagens/:id',(req,res) => {
  const id = req.params.id
  const nomeAtualizado = req.body.nome

  lista[id-1] = nomeAtualizado

  res.send('Nome atualizado com sucesso!')
})

// DELETE delete
app.delete('/personagens/:id',(req,res) => {
  const id = req.params.id

  lista.splice(id-1,1)

  res.send("Personagem removido com sucesso!")
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
}) // o app.listen tem que ser a última coisa da aplicação

