
import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { apiRequest } from '../utils/api';
import './AdminUsers.css';

function AdminUsers() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTab = searchParams.get('tab') === 'clients'
    ? 'clients'
    : 'teams';

  const [activeTab, setActiveTab] = useState(initialTab);
  const [searchTerm, setSearchTerm] = useState('');
  const [teams, setTeams] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const handleLogout = () => {
    localStorage.removeItem('myWeddsToken');
    localStorage.removeItem('myWeddsUser');
    navigate('/admin/login');
  };

  useEffect(() => {
    const tab = searchParams.get('tab') === 'clients'
      ? 'clients'
      : 'teams';

    setActiveTab(tab);
    setSearchTerm('');
    setMessage('');
  }, [searchParams]);

  const loadUsers = async () => {
    setLoading(true);
    setMessage('');

    try {
      const [teamsData, clientsData] = await Promise.all([
        apiRequest('/admin/teams'),
        apiRequest('/admin/clients')
      ]);

      setTeams(teamsData);
      setClients(clientsData);
    } catch (error) {
      setMessage(error.message || 'Failed to load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const changeTab = tab => {
    setSearchParams({ tab });
  };

  const currentUsers = activeTab === 'teams' ? teams : clients;

  const filteredUsers = currentUsers.filter(user => {
    const name = (
      activeTab === 'teams'
        ? user.teamName || user.name
        : user.name
    ).toLowerCase();

    const email = (user.email || '').toLowerCase();
    const search = searchTerm.toLowerCase();

    return name.includes(search) || email.includes(search);
  });

  const toggleAccountStatus = async user => {
    const currentStatus = user.accountStatus || 'active';

    const newStatus = currentStatus === 'active'
      ? (activeTab === 'teams' ? 'suspended' : 'inactive')
      : 'active';

    try {
      setMessage('');

      await apiRequest(`/admin/users/${user._id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus })
      });

      if (activeTab === 'teams') {
        setTeams(current =>
          current.map(item =>
            item._id === user._id
              ? { ...item, accountStatus: newStatus }
              : item
          )
        );
      } else {
        setClients(current =>
          current.map(item =>
            item._id === user._id
              ? { ...item, accountStatus: newStatus }
              : item
          )
        );
      }

      setMessage('Account status updated successfully.');
    } catch (error) {
      setMessage(error.message || 'Failed to update account status.');
    }
  };

  const formatStatus = status =>
    status
      ? status.charAt(0).toUpperCase() + status.slice(1)
      : 'Active';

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

          <Link
            to="/admin/users?tab=teams"
            className={`sidebar-link ${activeTab === 'teams' ? 'active' : ''}`}
          >
            <span>♧</span> Event Teams
          </Link>

          <Link
            to="/admin/users?tab=clients"
            className={`sidebar-link ${activeTab === 'clients' ? 'active' : ''}`}
          >
            <span>♙</span> Clients
          </Link>

          <Link to="/admin/bookings" className="sidebar-link">
            <span>▣</span> Bookings
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <p>ADMINISTRATOR</p>
          <strong>MY WEDDS Admin</strong>

          <button
            type="button"
            className="admin-logout-btn"
            onClick={handleLogout}
          >
            Sign out
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-breadcrumb">
              MY WEDDS / USERS / {activeTab.toUpperCase()}
            </p>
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
              onClick={() => changeTab('teams')}
            >
              Event Teams
            </button>

            <button
              className={activeTab === 'clients' ? 'active' : ''}
              onClick={() => changeTab('clients')}
            >
              Clients
            </button>
          </div>

          <div className="user-search">
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          {message && <p className="form-note">{message}</p>}

          <div className="user-table">
            <div className="user-table-header">
              <span>NAME</span>
              <span>EMAIL</span>
              {activeTab === 'teams' && <span>VERIFICATION</span>}
              <span>ACCOUNT STATUS</span>
              <span>ACTION</span>
            </div>

            {loading ? (
              <p className="no-users-found">Loading users...</p>
            ) : (
              filteredUsers.map(user => {
                const accountStatus = user.accountStatus || 'active';
                const verificationStatus = user.verificationStatus || 'pending';

                return (
                  <div className="user-table-row" key={user._id}>
                    <strong>
                      {activeTab === 'teams'
                        ? user.teamName || user.name
                        : user.name}
                    </strong>

                    <span>{user.email}</span>

                    {activeTab === 'teams' && (
                      <span className={`user-status ${verificationStatus}`}>
                        {formatStatus(verificationStatus)}
                      </span>
                    )}

                    <span className={`user-status ${accountStatus}`}>
                      {formatStatus(accountStatus)}
                    </span>

                    <button
                      className="user-action-btn"
                      onClick={() => toggleAccountStatus(user)}
                    >
                      {accountStatus === 'active'
                        ? 'Suspend'
                        : 'Reactivate'}
                    </button>
                  </div>
                );
              })
            )}

            {!loading && filteredUsers.length === 0 && (
              <p className="no-users-found">No users found.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminUsers;
