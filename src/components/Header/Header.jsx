import './Header.css';

const Header = ({ onAddUser }) => {
  return (
    <header className="header">
      <div className="header-left">
        <h1>👥 User Management</h1>
      </div>
      <div className="header-right">
        <button className="btn-add" onClick={onAddUser}>+ Add User</button>
      </div>
    </header>
  );
};

export default Header;