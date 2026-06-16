import { useState } from 'react';
import { Link } from 'react-router-dom';
import useTasks from '../hooks/useTasks';
import TaskList from '../components/TaskList';

const Home = () => {
  const [search, setSearch]           = useState('');
  const [debouncedSearch, setDebounced] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null); // { id, name }

  // debounce search
  const handleSearch = (e) => {
    const val = e.target.value;
    setSearch(val);
    clearTimeout(window._searchTimer);
    window._searchTimer = setTimeout(() => setDebounced(val), 400);
  };

  const params = debouncedSearch ? { search: debouncedSearch } : {};
  const { contacts, loading, error, total, deleteContact } = useTasks(params);

  const requestDelete = (id, name) => setConfirmDelete({ id, name });

  const confirmAndDelete = async () => {
    if (confirmDelete) {
      await deleteContact(confirmDelete.id);
      setConfirmDelete(null);
    }
  };

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <div className="hero-banner">
        <div className="container">
          <h1 className="hero-title">Contact Directory</h1>
          <p className="hero-subtitle">Manage all registered contacts and badge holders in one place</p>
        </div>
      </div>

      <main className="content-area">
        <div className="container">

          {/* Stats */}
          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div>
                <div className="stat-number">{loading ? '—' : total}</div>
                <div className="stat-label">Total Contacts</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🆕</div>
              <div>
                <div className="stat-number">{loading ? '—' : contacts.length}</div>
                <div className="stat-label">Showing Now</div>
              </div>
            </div>
          </div>

          {/* List header */}
          <div className="list-header">
            <h2 className="list-title">All Contacts</h2>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <div className="search-bar">
                <span className="search-icon">🔍</span>
                <input
                  placeholder="Search contacts…"
                  value={search}
                  onChange={handleSearch}
                />
                {search && (
                  <button
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#A0A3BA', fontSize: 16 }}
                    onClick={() => { setSearch(''); setDebounced(''); }}
                  >
                    ✕
                  </button>
                )}
              </div>
              <Link to="/add" className="btn btn-indigo btn-sm">
                + New Contact
              </Link>
            </div>
          </div>

          {/* Error */}
          {error && !loading && (
            <div style={{
              background: '#FEE2E2', border: '1.5px solid #FECACA', borderRadius: 12,
              padding: '16px 20px', marginBottom: 24, color: '#B91C1C', fontSize: '0.9rem'
            }}>
              ⚠️ {error}
            </div>
          )}

          {/* Contact list */}
          <TaskList
            contacts={contacts}
            onDelete={requestDelete}
            loading={loading}
          />
        </div>
      </main>

      {/* Delete confirm modal */}
      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: '2rem', marginBottom: 12 }}>🗑️</div>
            <h3 className="modal-title">Delete Contact?</h3>
            <p className="modal-desc">
              You're about to permanently delete <strong>{confirmDelete.name}</strong>. This cannot be undone.
            </p>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={confirmAndDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
