import { Link} from "react-router-dom";

export default function Header() {


  // Styles: single dark color scheme
  const headerStyles = {
    background: '#1a1a1a',
    color: '#f7f7f7',
    boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    transition: 'background 0.3s, color 0.3s'
  };
  const navLinkCommon = {
    borderRadius: 8,
    padding: '8px 20px',
    marginLeft: 12,
    fontWeight: 500,
    textDecoration: 'none',
    background: '#222',
    color: '#ffd700',
    border: 'none',
    cursor: 'pointer'
  };
  const brandStyle = {
    color: '#ffd700',
    fontWeight: 'bold',
    letterSpacing: '2px',
    fontSize: '2rem',
    textDecoration: 'none'
  };

  return (
    <header style={headerStyles}>
      <div
        style={{
          maxWidth: 1000,
          margin: '0 auto',
          padding: '2vh 5vw',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Brand / Logo */}
        <Link to="/" style={brandStyle}>
          Dummyit
        </Link>

        {/* Desktop Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center' }}>
            <>
              <Link to="/signup" style={navLinkCommon}>
                Sign Up
              </Link>
              <Link to="/login" style={navLinkCommon}>
                Login
              </Link>
            </>
        </nav>
      </div>
    </header>
  );
}
