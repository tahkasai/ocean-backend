import express from 'express'

const app = express()

app.get('/', (req, res) => {
  res.send('Hello World!')
})

const lista = ['Rick Sanchez','Morty Swith','Beth Smith']

app.get('/personagens',(req, res) => {
  res.send(lista)
})

app.get('/personagens/:id',(req, res) => {
  const id = req.params.id;

  const personagem = lista[id - 1]

  res.send(personagem)
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
}) // o app.listen tem que ser a última coisa da aplicação

