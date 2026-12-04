import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const { pathname } = useLocation();
  const isScanPage = pathname === '/';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="navbar-logo" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3L4 6.5V12C4 16.97 7.41 21.48 12 22.5C16.59 21.48 20 16.97 20 12V6.5L12 3Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M9 12L11 14L15.5 9.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="navbar-title">DepTrace</span>
        </Link>

        <nav className="navbar-nav" aria-label="Primary navigation">
          <Link
            to="/"
            className={`navbar-link ${isScanPage ? 'is-active' : ''}`}
          >
            {isScanPage ? 'Scan' : 'Back to Scan'}
          </Link>
          {!isScanPage && (
            <Link
              to="/results"
              className={`navbar-link ${pathname === '/results' ? 'is-active' : ''}`}
            >
              Results
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
