
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './AdminUsers.css';

function AdminUsers() {
  const [activeTab, setActiveTab] = useState('teams');
  const [searchTerm, setSearchTerm] = useState('');

  const [teams, setTeams] = useState([
    { id: 1, name: 'Rose Events', email: 'rose@example.com', status: 'Verified', accountStatus: 'Active' },
    { id: 2, name: 'Dream Weddings', email: 'dream@example.com', status: 'Pending', accountStatus: 'Active' },
    { id: 3, name: 'Golden Moments', email: 'golden@example.com', status: 'Verified', accountStatus: 'Active' },
    { id: 4, name: 'Blissful Celebrations', email: 'blissful@example.com', status: 'Verified', accountStatus: 'Suspended' },
  ]);

  const [clients, setClients] = useState([
    { id: 1, name: 'Anjali Menon', email: 'anjali@example.com', accountStatus: 'Active' },
    { id: 2, name: 'Rahul Nair', email: 'rahul@example.com', accountStatus: 'Active' },
    { id: 3, name: 'Sneha Thomas', email: 'sneha@example.com', accountStatus: 'Inactive' },
    { id: 4, name: 'Arjun Kumar', email: 'arjun@example.com', accountStatus: 'Active' },
  ]);

  const currentUsers = activeTab === 'teams' ? teams : clients;

  const filteredUsers = currentUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleAccountStatus = (id) => {
    if (activeTab === 'teams') {
      setTeams(current =>
        current.map(user =>
          user.id === id
            ? {
                ...user,
                accountStatus: user.accountStatus === 'Active' ? 'Suspended' : 'Active'
              }
            : user
        )
      );
    } else {
      setClients(current =>
        current.map(user =>
          user.id === id
            ? {
                ...user,
                accountStatus: user.accountStatus === 'Active' ? 'Inactive' : 'Active'
              }
            : user
        )
      );
    }
  };

  return (
    <div className="admin-dashboard">

      <aside className="admin-sidebar">
        <Link to="/" className="dashboard-logo">
          MY <span>WEDDS</span>
        </Link>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          <Link to="/admin/dashboard" className="sidebar-link">
            <span>▦</span> Overview
          </Link>

          <Link to="/admin/verifications" className="sidebar-link">
            <span>✓</span> Team Verification
          </Link>

          <Link to="/admin/users" className="sidebar-link active">
            <span>♙</span> User Management
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <p>ADMINISTRATOR</p>
          <strong>MY WEDDS Admin</strong>
          <Link to="/admin/login">Sign out</Link>
        </div>
      </aside>

      <main className="admin-main">

        <header className="admin-topbar">
          <div>
            <p className="admin-breadcrumb">MY WEDDS / USERS</p>
            <h1>User Management</h1>
          </div>
        </header>

        <section className="admin-welcome">
          <div>
            <p className="admin-tag">PLATFORM USERS</p>
            <h2>Manage your community.</h2>
            <p>View and manage registered clients and event teams.</p>
          </div>
        </section>

        <section className="admin-content-section">

          <div className="user-tabs">
            <button
              className={activeTab === 'teams' ? 'active' : ''}
              onClick={() => {
                setActiveTab('teams');
                setSearchTerm('');
              }}
            >
              Event Teams
            </button>

            <button
              className={activeTab === 'clients' ? 'active' : ''}
              onClick={() => {
                setActiveTab('clients');
                setSearchTerm('');
              }}
            >
              Clients
            </button>
          </div>

          <div className="user-search">
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="user-table">

            <div className="user-table-header">
              <span>NAME</span>
              <span>EMAIL</span>
              {activeTab === 'teams' && <span>VERIFICATION</span>}
              <span>ACCOUNT STATUS</span>
              <span>ACTION</span>
            </div>

            {filteredUsers.map(user => (
              <div className="user-table-row" key={user.id}>
                <strong>{user.name}</strong>

                <span>{user.email}</span>

                {activeTab === 'teams' && (
                  <span className={`user-status ${user.status.toLowerCase()}`}>
                    {user.status}
                  </span>
                )}

                <span className={`user-status ${user.accountStatus.toLowerCase()}`}>
                  {user.accountStatus}
                </span>

                <button
                  className="user-action-btn"
                  onClick={() => toggleAccountStatus(user.id)}
                >
                  {user.accountStatus === 'Active' ? 'Suspend' : 'Reactivate'}
                </button>
              </div>
            ))}

            {filteredUsers.length === 0 && (
              <p className="no-users-found">No users found.</p>
            )}

          </div>

        </section>

      </main>
    </div>
  );
}

export default AdminUsers;
