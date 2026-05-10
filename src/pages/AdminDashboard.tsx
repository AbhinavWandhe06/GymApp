import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, UserPlus, Users, Calendar, ShieldCheck } from 'lucide-react';
import './Dashboard.css';

const AdminDashboard: React.FC = () => {
  const { logout, users, addUser } = useAuth();
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [plan, setPlan] = useState('1');

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    addUser(newUsername, newPassword, parseInt(plan));
    setNewUsername('');
    setNewPassword('');
    alert('User generated successfully!');
  };

  return (
    <div className="dashboard-container">
      <nav className="glass">
        <div className="nav-logo">
          <ShieldCheck size={32} color="var(--primary)" />
          <span>Admin Panel</span>
        </div>
        <button onClick={logout} className="logout-btn">
          <LogOut size={18} /> Logout
        </button>
      </nav>

      <main>
        <div className="stats-row">
          <div className="stat-card glass">
            <Users size={24} />
            <div>
              <h3>{users.length}</h3>
              <p>Total Members</p>
            </div>
          </div>
          <div className="stat-card glass">
            <Calendar size={24} />
            <div>
              <h3>{new Date().toLocaleDateString()}</h3>
              <p>Today's Date</p>
            </div>
          </div>
        </div>

        <div className="admin-grid">
          <section className="add-user-section glass">
            <div className="section-header">
              <UserPlus size={20} />
              <h2>Generate New Member</h2>
            </div>
            <form onSubmit={handleAddUser}>
              <div className="input-group">
                <label>User ID / Username</label>
                <input 
                  type="text" 
                  value={newUsername} 
                  onChange={(e) => setNewUsername(e.target.value)}
                  required 
                />
              </div>
              <div className="input-group">
                <label>Generated Password</label>
                <input 
                  type="text" 
                  value={newPassword} 
                  onChange={(e) => setNewPassword(e.target.value)}
                  required 
                />
              </div>
              <div className="input-group">
                <label>Subscription Plan</label>
                <select value={plan} onChange={(e) => setPlan(e.target.value)}>
                  <option value="1">1 Month</option>
                  <option value="3">3 Months</option>
                  <option value="6">6 Months</option>
                  <option value="12">1 Year</option>
                </select>
              </div>
              <button type="submit" className="submit-btn">Generate & Add Member</button>
            </form>
          </section>

          <section className="users-list-section glass">
            <div className="section-header">
              <Users size={20} />
              <h2>Recent Members</h2>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>Plan</th>
                    <th>Expiry Date</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td>{u.username}</td>
                      <td><span className="plan-badge">{u.plan}</span></td>
                      <td>{new Date(u.expiryDate!).toLocaleDateString()}</td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan={3} style={{textAlign: 'center', padding: '20px'}}>No members found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
