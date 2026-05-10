import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Dumbbell, Calendar, CreditCard, User } from 'lucide-react';
import './Dashboard.css';

const UserDashboard: React.FC = () => {
  const { user, logout } = useAuth();

  const daysLeft = user?.expiryDate 
    ? Math.ceil((new Date(user.expiryDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24))
    : 0;

  return (
    <div className="dashboard-container">
      <nav className="glass">
        <div className="nav-logo">
          <Dumbbell size={32} color="var(--primary)" />
          <span>Member Portal</span>
        </div>
        <button onClick={logout} className="logout-btn">
          <LogOut size={18} /> Logout
        </button>
      </nav>

      <main className="user-main">
        <div className="user-welcome glass">
          <div className="avatar-circle">
            <User size={40} />
          </div>
          <div>
            <h1>Welcome, {user?.username}!</h1>
            <p>Your fitness journey is in full swing.</p>
          </div>
        </div>

        <div className="user-stats">
          <div className="stat-card glass highlight">
            <Calendar size={32} />
            <div>
              <h3>{daysLeft} Days</h3>
              <p>Remaining in Plan</p>
            </div>
          </div>
          <div className="stat-card glass">
            <CreditCard size={32} />
            <div>
              <h3>{user?.plan}</h3>
              <p>Active Subscription</p>
            </div>
          </div>
        </div>

        <section className="membership-details glass">
          <h2>Membership Summary</h2>
          <div className="detail-row">
            <span>Status</span>
            <span className="status-active">Active</span>
          </div>
          <div className="detail-row">
            <span>Valid Until</span>
            <span>{user?.expiryDate ? new Date(user.expiryDate).toLocaleDateString() : 'N/A'}</span>
          </div>
          <div className="detail-row">
            <span>Member ID</span>
            <span>#{user?.id}</span>
          </div>
        </section>
      </main>
    </div>
  );
};

export default UserDashboard;
