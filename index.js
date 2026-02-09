import express from 'express'

const app = express()

app.get('/', (req, res) => {
  res.send('Hello World!')
})

const lista = ['Rick Sanches','Morty Swith','Beth Smith']

app.get('/personagens',(req, res) => {
  res.send(lista)
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
}) // o app.listen tem que ser a última coisa da aplicação

