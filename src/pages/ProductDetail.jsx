import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Badge, Spinner } from 'react-bootstrap';
import { fetchProductById, getImageUrl } from '../services/api';

export default function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    fetchProductById(id).then(data => {
      setProduct(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return (
    <div className="text-center py-5 mt-5">
      <Spinner animation="border" style={{ color: '#D4AF37' }} />
      <p className="mt-3 text-muted">Loading product...</p>
    </div>
  );

  if (!product) return <p className="text-center mt-5">Product not found.</p>;

  const handleBuyCOD = () => {
    addToCart({ ...product, qty: 1 });
    navigate('/checkout');
  };

  const handleBuyOnline = () => {
    addToCart({ ...product, qty: 1 });
    navigate('/checkout?payment=online');
  };

  return (
    <Container className="py-5">
      <Row className="align-items-start">
        {/* LEFT: IMAGE WITH HOVER */}
        <Col md={6} className="d-flex justify-content-center mb-4 mb-md-0">
          <div
            className="image-wrapper"
            style={{
              maxWidth: '420px',
              width: '100%',
              overflow: 'hidden',
              borderRadius: '16px',
              background: '#FAF8F5',
              padding: '20px',
              boxShadow: '0 4px 20px rgba(212,175,55,0.15)'
            }}
          >
            <img
              src={getImageUrl(product.imageUrl)}
              className="product-detail-img"
              alt={product.name}
              style={{
                width: '100%',
                height: '400px',
                objectFit: 'cover',
                borderRadius: '12px',
                transition: 'transform 0.4s ease',
                cursor: 'zoom-in'
              }}
            />
          </div>
        </Col>

        {/* RIGHT: DETAILS */}
        <Col md={6}>
          <span className="text-uppercase text-muted fw-semibold" style={{ fontSize: '0.8rem', letterSpacing: '1.5px' }}>
            {product.categoryName}
          </span>
          <h1 className="text-maroon mt-1" style={{ fontFamily: 'Playfair Display', fontSize: '2rem', lineHeight: 1.3 }}>
            {product.name}
          </h1>

          <div className="d-flex align-items-center gap-2 mb-3">
            {product.rating && (
              <span className="badge bg-warning text-dark">
                ★ {product.rating} ({product.reviewsCount} reviews)
              </span>
            )}
            {product.tag && (
              <Badge bg="danger" className="rounded-pill px-3">{product.tag}</Badge>
            )}
          </div>

          <h2 className="fw-bold mb-3" style={{ color: '#7A0016', fontSize: '2rem' }}>
            ₹{product.price?.toLocaleString('en-IN')}
          </h2>

          <div className="d-flex gap-2 mb-4 flex-wrap">
            <Badge bg="success" className="px-3 py-2">Cash on Delivery</Badge>
            <Badge bg="primary" className="px-3 py-2">Online Payment</Badge>
            <Badge bg="info" text="dark" className="px-3 py-2">Free Returns</Badge>
          </div>

          <hr />

          <div className="mb-3" style={{ lineHeight: 2.2 }}>
            {product.material && <p className="mb-1"><b>Material:</b> {product.material}</p>}
            {product.metalFinish && <p className="mb-1"><b>Finish:</b> {product.metalFinish}</p>}
            {product.color && <p className="mb-1"><b>Color:</b> {product.color}</p>}
            {product.occasion && <p className="mb-1"><b>Occasion:</b> {product.occasion}</p>}
          </div>

          <p className="mt-2 text-muted" style={{ lineHeight: 1.7 }}>{product.description}</p>

          <div className="d-grid gap-3 d-md-flex mt-4">
            <Button size="lg" className="btn-gold flex-grow-1" onClick={handleBuyCOD}>
              🛍 Buy Now - COD
            </Button>
            <Button size="lg" className="btn-maroon flex-grow-1" onClick={handleBuyOnline}>
              💳 Buy Now - Pay Online
            </Button>
          </div>

          <Button
            variant="outline-secondary"
            className="w-100 mt-3"
            onClick={() => addToCart({ ...product, qty: 1 })}
          >
            🛒 Add to Cart
          </Button>
        </Col>
      </Row>

      <style>{`
        .image-wrapper:hover .product-detail-img { transform: scale(1.08); }
        .image-wrapper:hover { box-shadow: 0 12px 32px rgba(212, 175, 55, 0.35) !important; }
      `}</style>
    </Container>
  );
}