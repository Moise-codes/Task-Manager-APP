import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="page-wrapper">
    <main className="content-area">
      <div className="container">
        <div className="state-card" style={{ marginTop: 64 }}>
          <div className="state-icon" style={{ fontSize: '4rem' }}>🔍</div>
          <h2 className="state-title" style={{ fontSize: '1.5rem' }}>404 — Page Not Found</h2>
          <p className="state-desc">The page you're looking for doesn't exist or has been moved.</p>
          <Link to="/" className="btn btn-indigo">
            ← Back to Contacts
          </Link>
        </div>
      </div>
    </main>
  </div>
);

export default NotFound;
