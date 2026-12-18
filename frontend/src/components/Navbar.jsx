const Navbar = ({ userEmail, onLogout }) => {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="brand-dot" />
        <h1>BudgetFlow</h1>
      </div>
      <div className="navbar-actions">
        {userEmail && <span className="user-email">{userEmail}</span>}
        <button type="button" className="btn btn-outline" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;