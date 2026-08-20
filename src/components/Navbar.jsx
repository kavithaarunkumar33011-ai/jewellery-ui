import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

export default function AppNavbar({ cartCount = 0 }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <Navbar bg="white" expand="lg" sticky="top" className="shadow-sm" style={{ borderBottom: '2px solid #F4E4BA' }}>
      <Container>
        <Navbar.Brand as={Link} to="/" style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: '1.4rem', color: '#7A0016' }}>
          <span style={{ color: '#D4AF37' }}>✦</span> Sri Padma Jewellery
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto align-items-center gap-1">
            <Nav.Link
              as={Link} to="/"
              style={{ fontWeight: isActive('/') ? 600 : 400, color: isActive('/') ? '#7A0016' : '#333' }}
            >
              Home
            </Nav.Link>

            <Nav.Link
              as={Link} to="/categories"
              style={{ fontWeight: isActive('/categories') ? 600 : 400, color: isActive('/categories') ? '#7A0016' : '#333' }}
            >
              Categories
            </Nav.Link>

            <Nav.Link
              as={Link} to="/filter"
              style={{
                fontWeight: 600,
                color: isActive('/filter') ? '#D4AF37' : '#7A0016',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <span>⚙</span> Filter & Shop
            </Nav.Link>

            <Nav.Link
              as={Link} to="/login"
              style={{
                border: '1.5px solid #7A0016',
                color: '#7A0016',
                borderRadius: '8px',
                padding: '6px 16px',
                fontWeight: 500,
                fontSize: '0.9rem'
              }}
            >
              Login
            </Nav.Link>

            <Nav.Link
              as={Link} to="/register"
              style={{
                background: 'linear-gradient(135deg, #D4AF37, #B59021)',
                color: 'white',
                borderRadius: '8px',
                padding: '6px 16px',
                fontWeight: 600,
                fontSize: '0.9rem'
              }}
            >
              Register
            </Nav.Link>

            <Nav.Link as={Link} to="/cart" className="position-relative ms-1">
              <i className="bi bi-bag2 fs-5" style={{ color: '#7A0016' }}></i>
              {cartCount > 0 && (
                <Badge
                  bg="danger"
                  className="position-absolute top-0 start-100 translate-middle rounded-pill badge-pulse"
                  style={{ fontSize: '0.65rem' }}
                >
                  {cartCount}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}