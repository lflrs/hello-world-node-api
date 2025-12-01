const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'Hello, World Bonito!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API rodando na porta ${PORT}`);
});