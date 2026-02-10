

const express = require('express');
const app = express();
app.use(express.json());

// Rota de teste
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Importa as rotas dos personagens
const personagemRoutes = require('./routes/personagemRoutes');
app.use('/personagens', personagemRoutes);

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});

