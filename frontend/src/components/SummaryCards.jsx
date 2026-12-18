const SummaryCards = ({ transactions }) => {
  const totalIncome = transactions
    .filter((t) => t.type === 'Income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'Expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalIncome - totalExpense;

  const formatCurrency = (val) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(val);

  return (
    <section className="summary-grid">
      <div className="card summary-card balance">
        <span className="card-label">Net Balance</span>
        <strong className={`card-value ${netBalance < 0 ? 'negative' : ''}`}>
          {formatCurrency(netBalance)}
        </strong>
      </div>
      <div className="card summary-card income">
        <span className="card-label">Total Income</span>
        <strong className="card-value positive">{formatCurrency(totalIncome)}</strong>
      </div>
      <div className="card summary-card expense">
        <span className="card-label">Total Expense</span>
        <strong className="card-value negative">{formatCurrency(totalExpense)}</strong>
      </div>
    </section>
  );
};

export default SummaryCards;