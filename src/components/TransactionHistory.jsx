export function TransactionHistory({ transactions, onDelete }) {
  return (
    <div className="history-section">
      <h2>History</h2>
      <div className="transactions-list">
        {transactions.length === 0 ? (
          <p className="empty-message">No transactions yet</p>
        ) : (
          transactions.map((transaction) => (
            <div
              key={transaction.id}
              className={`transaction-item ${
                transaction.amount >= 0 ? 'income' : 'expense'
              }`}
            >
              <div className="transaction-info">
                <span className="transaction-text">{transaction.text}</span>
                <button
                  className="delete-btn"
                  onClick={() => onDelete(transaction.id)}
                  title="Delete transaction"
                >
                  ×
                </button>
              </div>
              <span className="transaction-amount">
                {transaction.amount >= 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
