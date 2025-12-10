import { useState } from 'react';

export function AddTransaction({ onAdd }) {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim() === '' || amount === '') {
      alert('Please enter both text and amount');
      return;
    }

    onAdd({
      text: text.trim(),
      amount: parseFloat(amount),
    });

    setText('');
    setAmount('');
  };

  return (
    <div className="add-transaction-section">
      <h2>Add new transaction</h2>
      <form onSubmit={handleSubmit} className="transaction-form">
        <div className="form-group">
          <input
            type="text"
            placeholder="Text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <input
            type="number"
            placeholder="Amount (negative - expense, positive - income)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            step="0.01"
            className="form-input"
          />
        </div>

        <button type="submit" className="add-btn">
          Add transaction
        </button>
      </form>
    </div>
  );
}
