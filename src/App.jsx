import { useState } from 'react';
import './index.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'tosca123') {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid credentials. Use admin / tosca123');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
  };

  if (isLoggedIn) {
    return <Dashboard onLogout={handleLogout} username={username} />;
  }

  return (
    <div className="app-container">
      <div className="glass-panel" style={{ maxWidth: '400px', margin: '10vh auto' }}>
        <div className="header" style={{ justifyContent: 'center' }}>
          <h1>QA Auto Portal</h1>
        </div>
        <p className="text-center mb-4" style={{ color: 'var(--text-muted)' }}>Sign in to access the test playground.</p>
        
        <form id="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username-input">Username</label>
            <input 
              id="username-input"
              className="form-control"
              type="text" 
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password-input">Password</label>
            <input 
              id="password-input"
              className="form-control"
              type="password" 
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <div id="login-error-message" style={{ color: 'var(--error)', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</div>}

          <button id="login-button" type="submit" style={{ width: '100%' }}>
            Login to Portal
          </button>
        </form>
      </div>
    </div>
  );
}

function Dashboard({ onLogout, username }) {
  const [activeTab, setActiveTab] = useState('Insurance');

  return (
    <div className="app-container">
      <div className="glass-panel">
        <div className="header">
          <h1>Tricentis Demo Hub</h1>
          <div className="flex gap-4" style={{ alignItems: 'center' }}>
            <span id="welcome-message">Welcome, <strong>{username}</strong></span>
            <button id="logout-button" className="btn-secondary" onClick={onLogout}>Logout</button>
          </div>
        </div>

        <div className="flex gap-4 mb-4">
          <button 
            id="tab-insurance" 
            className={activeTab === 'Insurance' ? '' : 'btn-secondary'}
            onClick={() => setActiveTab('Insurance')}
          >
            Vehicle Insurance
          </button>
          <button 
            id="tab-inventory" 
            className={activeTab === 'Inventory' ? '' : 'btn-secondary'}
            onClick={() => setActiveTab('Inventory')}
          >
            Data Table
          </button>
        </div>

        {activeTab === 'Insurance' ? <InsuranceForm /> : <InventoryTable />}
      </div>
    </div>
  );
}

function InsuranceForm() {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('Quote successfully generated! Reference ID: ' + Math.floor(Math.random() * 100000));
  };

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Automobile Quote</h2>
      <form id="insurance-form" onSubmit={handleSubmit}>
        <div className="flex gap-4">
          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="make-dropdown">Make</label>
            <select id="make-dropdown" className="form-control">
              <option value="">– Please select –</option>
              <option value="Audi">Audi</option>
              <option value="BMW">BMW</option>
              <option value="Ford">Ford</option>
              <option value="Honda">Honda</option>
              <option value="Toyota">Toyota</option>
            </select>
          </div>
          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="engine-performance">Engine Performance [kW]</label>
            <input id="engine-performance" type="number" className="form-control" />
          </div>
        </div>

        <div className="form-group">
          <label>Date of Manufacture</label>
          <input id="dateofmanufacture" type="date" className="form-control" style={{ maxWidth: '200px' }} />
        </div>

        <div className="form-group">
          <label>Number of Seats</label>
          <div className="radio-group" id="seats-radio-group">
            <label><input type="radio" name="seats" value="1" /> 1</label>
            <label><input type="radio" name="seats" value="2" /> 2</label>
            <label><input type="radio" name="seats" value="3" /> 3</label>
            <label><input type="radio" name="seats" value="4" /> 4</label>
            <label><input type="radio" name="seats" value="5" defaultChecked /> 5</label>
          </div>
        </div>

        <div className="form-group">
          <label>Optional Products</label>
          <div className="checkbox-group" id="insurance-checkbox-group">
            <label><input id="opt-europrotect" type="checkbox" /> Euro Protection</label>
            <label><input id="opt-legaldefense" type="checkbox" /> Legal Defense Insurance</label>
          </div>
        </div>

        <button id="calculate-quote-btn" type="submit">Calculate Quote</button>
        {message && <div id="success-message" style={{ marginTop: '1rem', color: 'var(--success)', fontWeight: 'bold' }}>{message}</div>}
      </form>
    </div>
  );
}

function InventoryTable() {
  const data = [
    { id: '1001', name: 'Selenium Module', type: 'Framework', status: 'Active' },
    { id: '1002', name: 'Tosca Commander', type: 'Enterprise', status: 'Active' },
    { id: '1003', name: 'TestArchitect', type: 'Legacy', status: 'Inactive' },
    { id: '1004', name: 'qTest Manager', type: 'Test Mgmt', status: 'Active' },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: '1rem' }}>Automation Tools Inventory</h2>
      <div className="table-container">
        <table id="inventory-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={row.id} id={`row-${index}`}>
                <td>{row.id}</td>
                <td>{row.name}</td>
                <td>{row.type}</td>
                <td>
                  <span className={`status-badge status-${row.status.toLowerCase()}`}>{row.status}</span>
                </td>
                <td>
                  <button id={`edit-btn-${row.id}`} className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
