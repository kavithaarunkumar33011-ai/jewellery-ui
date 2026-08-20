import { Container, Row, Col, Button, Card, ListGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { getImageUrl } from '../services/api';

export default function CartPage({ cart, setCart }) {
  const navigate = useNavigate();

  const subtotal = cart.reduce((total, item) => total + (item.price * item.qty), 0);
  const shipping = subtotal > 5000 ? 0 : 150;
  const total = subtotal + shipping;

  const updateQty = (id, qty) => {
    if (qty < 1) return;
    setCart(cart.map(item => item.id === id ? { ...item, qty } : item));
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  if (cart.length === 0) {
    return (
      <Container className="py-5 text-center" style={{ minHeight: '60vh' }}>
        <div style={{ fontSize: '4rem' }}>🛒</div>
        <h2 style={{ color: '#7A0016', fontFamily: 'Playfair Display' }}>Your Cart is Empty</h2>
        <p className="text-muted mb-4">Looks like you haven't added any jewellery yet.</p>
        <Link to="/"><Button className="btn-gold mt-2 px-4">Shop Now</Button></Link>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h1 className="mb-4 text-maroon" style={{ fontFamily: 'Playfair Display' }}>Shopping Cart</h1>
      <Row>
        {/* LEFT: CART ITEMS */}
        <Col lg={8}>
          <Card className="shadow-sm border-0 rounded-4">
            <ListGroup variant="flush">
              {cart.map(item => (
                <ListGroup.Item key={item.id} className="py-3 px-4">
                  <Row className="align-items-center">
                    <Col md={2} xs={3}>
                      <img
                        src={getImageUrl(item.imageUrl)}
                        alt={item.name}
                        style={{
                          width: '75px',
                          height: '75px',
                          objectFit: 'cover',
                          borderRadius: '10px',
                          border: '1px solid #eee'
                        }}
                        onError={(e) => { e.target.src = '/images/cat-necklace-1.jpg'; }}
                      />
                    </Col>
                    <Col md={4} xs={9}>
                      <Link to={`/product/${item.id}`} className="text-decoration-none fw-semibold" style={{ color: '#7A0016' }}>
                        {item.name}
                      </Link>
                      <p className="text-muted mb-0 small">{item.categoryName}</p>
                      <p className="text-muted mb-0 small">₹{item.price?.toLocaleString('en-IN')} each</p>
                    </Col>
                    <Col md={3} xs={6} className="mt-2 mt-md-0">
                      <div className="d-flex align-items-center gap-2">
                        <Button size="sm" variant="outline-secondary" style={{ width: '30px', height: '30px', padding: 0 }} onClick={() => updateQty(item.id, item.qty - 1)}>−</Button>
                        <span className="fw-bold">{item.qty}</span>
                        <Button size="sm" variant="outline-secondary" style={{ width: '30px', height: '30px', padding: 0 }} onClick={() => updateQty(item.id, item.qty + 1)}>+</Button>
                      </div>
                    </Col>
                    <Col md={2} xs={4} className="fw-bold text-maroon mt-2 mt-md-0">
                      ₹{(item.price * item.qty).toLocaleString('en-IN')}
                    </Col>
                    <Col md={1} xs={2} className="mt-2 mt-md-0">
                      <Button size="sm" variant="link" className="text-danger p-0" onClick={() => removeItem(item.id)}>✕</Button>
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>

        {/* RIGHT: ORDER SUMMARY */}
        <Col lg={4}>
          <Card className="shadow-sm border-0 rounded-4 sticky-top" style={{ top: '80px' }}>
            <Card.Body className="p-4">
              <h4 className="text-maroon mb-3" style={{ fontFamily: 'Playfair Display' }}>Order Summary</h4>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Subtotal ({cart.reduce((t, i) => t + i.qty, 0)} items)</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Shipping</span>
                <span className={shipping === 0 ? 'text-success fw-semibold' : ''}>
                  {shipping === 0 ? '✓ FREE' : `₹${shipping}`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-muted small mb-2">Add ₹{(5000 - subtotal).toLocaleString('en-IN')} more for free shipping</p>
              )}
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                <span>Total</span>
                <span className="text-maroon">₹{total.toLocaleString('en-IN')}</span>
              </div>
              <Button className="btn-gold w-100 mb-2 py-2" onClick={() => navigate('/checkout')}>
                Proceed to Checkout
              </Button>
              <Link to="/">
                <Button variant="outline-secondary" className="w-100 py-2">Continue Shopping</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}