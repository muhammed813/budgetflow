import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { transactionAPI } from '../api';
import Navbar from '../components/Navbar';
import SummaryCards from '../components/SummaryCards';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMonth, setSelectedMonth] = useState('');
  const navigate = useNavigate();

  const userEmail = localStorage.getItem('userEmail') || '';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    navigate('/login');
  };

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await transactionAPI.getAll();
        setTransactions(data);
      } catch (err) {
        if (err.message.toLowerCase().includes('authorized')) {
          handleLogout();
        } else {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      const itemMonth = new Date(item.date).toISOString().slice(0, 7);
      const matchesMonth = !selectedMonth || itemMonth === selectedMonth;

      return matchesCategory && matchesMonth;
    });
  }, [transactions, selectedCategory, selectedMonth]);

  const handleSaveTransaction = async (formData) => {
    if (editingTransaction) {
      const updated = await transactionAPI.update(editingTransaction._id, formData);
      setTransactions((prev) =>
        prev.map((item) => (item._id === updated._id ? updated : item))
      );
      setEditingTransaction(null);
    } else {
      const created = await transactionAPI.create(formData);
      setTransactions((prev) => [created, ...prev]);
    }
  };

  const handleDeleteTransaction = async (id) => {
    try {
      await transactionAPI.remove(id);
      setTransactions((prev) => prev.filter((item) => item._id !== id));
      if (editingTransaction?._id === id) {
        setEditingTransaction(null);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app-layout">
      <Navbar userEmail={userEmail} onLogout={handleLogout} />

      <main className="main-container">
        {error && <div className="alert alert-error">{error}</div>}

        <SummaryCards transactions={filteredTransactions} />

        {loading ? (
          <p className="loading-text">Loading your transactions...</p>
        ) : (
          <div className="dashboard-grid">
            <TransactionForm
              onSubmit={handleSaveTransaction}
              editingTransaction={editingTransaction}
              onCancelEdit={() => setEditingTransaction(null)}
            />

            <TransactionList
              transactions={filteredTransactions}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedMonth={selectedMonth}
              onMonthChange={setSelectedMonth}
              onClearFilters={() => {
                setSelectedCategory('All');
                setSelectedMonth('');
              }}
              onEdit={(tx) => setEditingTransaction(tx)}
              onDelete={handleDeleteTransaction}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;