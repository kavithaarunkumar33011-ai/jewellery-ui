import { useState } from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../services/api';

export default function ProductCard({ product, onAddToCart, onQuickView }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleCartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <Card className="h-100 border-0 shadow-sm card-hover rounded-4 overflow-hidden position-relative bg-white">
      {/* Wishlist Button */}
      <button 
        onClick={toggleWishlist}
        className="position-absolute top-0 end-0 m-3 btn btn-light rounded-circle p-2 shadow-sm border-0 d-flex align-items-center justify-content-center"
        style={{ width: '36px', height: '36px', zIndex: 5, backgroundColor: 'rgba(255, 255, 255, 0.9)' }}
        title="Add to Wishlist"
      >
        <i className={`bi ${isWishlisted ? 'bi-heart-fill text-danger' : 'bi-heart text-secondary'}`}></i>
      </button>

      {/* Tag Badge */}
      {product.tag && (
        <Badge 
          bg="warning" 
          text="dark" 
          className="position-absolute top-0 start-0 m-3 px-3 py-2 rounded-pill shadow-sm font-weight-bold"
          style={{ zIndex: 5, fontSize: '0.75rem', letterSpacing: '0.5px' }}
        >
          {product.tag}
        </Badge>
      )}

      {/* Image Container with Hover Zoom */}
      <Link to={`/product/${product.id}`} className="text-decoration-none text-dark overflow-hidden position-relative d-block">
        <div style={{ height: '240px', backgroundColor: '#FAF8F5', overflow: 'hidden' }} className="d-flex align-items-center justify-content-center p-3">
          <img 
            src={getImageUrl(product.imageUrl)} 
            alt={product.name} 
            className="w-100 h-100 object-fit-cover transition-transform duration-500"
            style={{ transition: 'transform 0.4s ease' }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          />
        </div>
      </Link>

      <Card.Body className="d-flex flex-column p-3">
        <div className="d-flex justify-content-between align-items-center mb-1">
          <span className="text-uppercase text-muted fw-semibold" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>
            {product.categoryName || product.category}
          </span>
          {product.rating && (
            <span className="badge bg-light text-dark border">
              <i className="bi bi-star-fill text-warning me-1"></i>{product.rating}
            </span>
          )}
        </div>

        <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
          <h5 className="fw-bold mb-2 text-truncate font-serif" style={{ fontSize: '1.05rem', color: '#2C2C2C' }} title={product.name}>
            {product.name}
          </h5>
        </Link>

        <p className="text-muted small text-truncate-2 mb-3" style={{ height: '38px', fontSize: '0.85rem', lineHeight: '1.3' }}>
          {product.description || 'Premium handcrafted gold plated jewellery with exquisite finish.'}
        </p>

        <div className="mt-auto d-flex align-items-center justify-content-between pt-2 border-top">
          <div>
            <span className="fs-5 fw-bold text-maroon">₹{(product.price || 0).toLocaleString('en-IN')}</span>
          </div>
          
          <Button 
            onClick={handleCartClick}
            className={`btn-sm px-3 py-2 rounded-3 fw-semibold ${isAdded ? 'btn-success text-white' : 'btn-gold'}`}
          >
            {isAdded ? (
              <span><i className="bi bi-check-lg me-1"></i>Added</span>
            ) : (
              <span><i className="bi bi-cart-plus me-1"></i>Add</span>
            )}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}