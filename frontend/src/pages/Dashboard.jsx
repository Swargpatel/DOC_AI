import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard({ onLogout }) {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <h2>DOC AI</h2>
        <div className="navbar-right">
          <span>Welcome, {user.username}</span>
          <Link to="/upload">Upload</Link>
          <Link to="/chat">Chat</Link>
          <button onClick={onLogout} className="btn btn-danger">Logout</button>
        </div>
      </nav>
      <div className="container">
        <div className="dashboard-content">
          <h1>Dashboard</h1>
          <div className="dashboard-grid">
            <Link to="/upload" className="dashboard-card">
              <div className="card-icon">📁</div>
              <h3>Upload Documents</h3>
              <p>Upload and manage your PDF and DOC files</p>
            </Link>
            <Link to="/chat" className="dashboard-card">
              <div className="card-icon">💬</div>
              <h3>Chat</h3>
              <p>Real-time messaging with other users</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
