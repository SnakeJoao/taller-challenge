const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let transactions = [];

app.post('/transcations', (req, res) => {
  const { amount, description } = req.body;
  const transaction = { amount, description };
  transactions.push(transaction);
  res.status(200).json(transaction);
});

app.get('/transcations', (req, res) => {
  res.json(transactions);
});

app.listen(PORT, () => {
  console.log(`server running in http://localhost:${PORT}`)
})