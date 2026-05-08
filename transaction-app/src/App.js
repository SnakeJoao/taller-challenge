import React, { useState, useEffect } from 'react';

function App() {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetchTransactions();
  }, [])

  const fetchTransactions = async () => {
    const response = await fetch('http://localhost:3001/transcations');
    const data = await response.json();
    setTransactions(data);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('http://localhost:3001/transcations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ amount, description }),
    });
    const data = await response.json();
    setTransactions([...transactions, data]);
    setAmount('');
    setDescription('');
  }

  return (
    <div>
      <h1>Register Transaction</h1>
      <form onSubmit={handleSubmit}>
        <input
          type='number'
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder='Amount'
          required
        />
        <input
          type='text'
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder='Description'
          required
        />
        <button type='submit'>Send</button>
      </form>
      <h2>Transactions:</h2>
      <ul>
        {transactions.map((transaction, index) => (
          <li key={index}>{transaction.amount} - {transaction.description}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
