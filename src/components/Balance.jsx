export function Balance({ income, expense }) {
  const balance = income - expense;

  return (
    <div className="balance-section">
      <div className="balance-card">
        <div className="balance-label">YOUR BALANCE</div>
        <div className="balance-amount">${balance.toFixed(2)}</div>
      </div>

      <div className="stats-container">
        <div className="stat-card income">
          <div className="stat-label">INCOME</div>
          <div className="stat-amount">${income.toFixed(2)}</div>
        </div>

        <div className="stat-card expense">
          <div className="stat-label">EXPENSE</div>
          <div className="stat-amount">${expense.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}
