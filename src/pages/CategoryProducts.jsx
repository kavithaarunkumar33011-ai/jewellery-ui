import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/api';
import Footer from './Footer';

function CategoryProducts({ cart, setCart }) {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchProducts(categoryName).then(data => {
      setProducts(data);
      setLoading(false);
    });
  }, [categoryName]);

  const handleAddToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const displayName = categoryName
    ? categoryName.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
    : 'Products';

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #7A0016 0%, #A52A2A 100%)',
        padding: '50px 0 40px',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', marginBottom: '8px' }}>
          {displayName}
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1rem', margin: 0 }}>
          {products.length} items found
        </p>
      </div>

      <Container className="py-5">
        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" style={{ color: '#D4AF37' }} />
            <p className="mt-3 text-muted">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-5">
            <h4 className="text-muted">No products found in this category.</h4>
          </div>
        ) : (
          <Row>
            {products.map(product => (
              <Col lg={3} md={4} sm={6} key={product.id} className="mb-4">
                <ProductCard product={product} onAddToCart={handleAddToCart} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
      <Footer />
    </div>
  );
}

export default CategoryProducts;