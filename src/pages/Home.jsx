import { useEffect, useState } from 'react';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import Banner from './Banner';
import TrustBar from './TrustBar';
import Footer from './Footer';
import ShopByCategory from './ShopByCategory';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/api';

export default function Home({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts().then(data => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <Banner />
      <TrustBar />
      <ShopByCategory />

      {/* FEATURED COLLECTION */}
      <Container className="py-5">
        <div className="text-center mb-5">
          <h2 className="text-maroon" style={{ fontFamily: 'Playfair Display', fontSize: '2.2rem' }}>
            Featured Collection
          </h2>
          <p className="text-muted" style={{ fontSize: '1.05rem' }}>
            Handpicked treasures — crafted with love, worn with pride
          </p>
          <div style={{ width: '60px', height: '3px', background: 'linear-gradient(90deg, #7A0016, #D4AF37)', margin: '0 auto', borderRadius: '2px' }} />
        </div>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" style={{ color: '#D4AF37' }} />
            <p className="mt-3 text-muted">Loading collection...</p>
          </div>
        ) : (
          <Row>
            {products.map(p => (
              <Col lg={3} md={4} sm={6} key={p.id} className="mb-4">
                <ProductCard product={p} onAddToCart={addToCart} />
              </Col>
            ))}
          </Row>
        )}
      </Container>

      <Footer />
    </div>
  );
}