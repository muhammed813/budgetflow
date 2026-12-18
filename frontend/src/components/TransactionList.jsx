const CATEGORIES = ['All', 'Food', 'Transportation', 'Education', 'Entertainment', 'Bills', 'Other'];

const TransactionList = ({
  transactions,
  selectedCategory,
  onCategoryChange,
  selectedMonth,
  onMonthChange,
  onClearFilters,
  onEdit,
  onDelete,
}) => {
  const formatCurrency = (val) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(val);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

  return (
    <div className="card list-card">
      <div className="list-header">
        <h2>Transactions ({transactions.length})</h2>
        <div className="filters">
          <select
            aria-label="Filter by category"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>

          <input
            type="month"
            aria-label="Filter by month"
            value={selectedMonth}
            onChange={(e) => onMonthChange(e.target.value)}
          />

          {(selectedCategory !== 'All' || selectedMonth !== '') && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={onClearFilters}>
              Reset
            </button>
          )}
        </div>
      </div>

      {transactions.length === 0 ? (
        <p className="empty-state">No transactions found for the selected filters.</p>
      ) : (
        <div className="table-wrapper">
          <table className="transaction-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((item) => (
                <tr key={item._id}>
                  <td className="tx-title">{item.title}</td>
                  <td>
                    <span className="badge">{item.category}</span>
                  </td>
                  <td className="tx-date">{formatDate(item.date)}</td>
                  <td className={`tx-amount ${item.type === 'Income' ? 'positive' : 'negative'}`}>
                    {item.type === 'Income' ? '+' : '-'}
                    {formatCurrency(item.amount)}
                  </td>
                  <td className="tx-actions">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => onEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => onDelete(item._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TransactionList;