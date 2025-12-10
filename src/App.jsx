import { useState } from 'react'
import './App.css'
import { Header, Balance, TransactionHistory, AddTransaction } from './components'

function App() {
  const [transactions, setTransactions] = useState([])

  const income = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0)

  const expense = transactions
    .filter(t => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0)

  const handleAddTransaction = ({ text, amount }) => {
    const newTransaction = {
      id: Date.now(),
      text,
      amount,
    }
    setTransactions([newTransaction, ...transactions])
  }

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  return (
    <div className="app-container">
      <Header />
      <main className="app-main">
        <Balance income={income} expense={expense} />
        <TransactionHistory
          transactions={transactions}
          onDelete={handleDeleteTransaction}
        />
        <AddTransaction onAdd={handleAddTransaction} />
      </main>
    </div>
  )
}

export default App
