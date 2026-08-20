import { useState, useEffect, useMemo } from 'react';
import { Container, Row, Col, Form, Button, Badge, Spinner, Offcanvas } from 'react-bootstrap';
import { fetchProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import Footer from './Footer';

// All available filter options
const MATERIAL_OPTIONS = [
  "22K Yellow Gold",
  "18K White Gold Plated",
  "18K Rose Gold Plated",
  "Gold Plated Brass",
  "Brass Alloy",
  "925 Sterling Silver",
  "Silver Alloy",
  "Oxidised Silver",
  "Copper Base",
  "Gold Plated Copper",
];

const COLOR_OPTIONS = [
  "Gold",
  "Rose Gold",
  "Antique Gold",
  "Silver",
  "Antique Silver",
];

const CATEGORY_OPTIONS = [
  "Aaram", "Bangles", "Rings", "Necklaces",
  "Chain", "Earrings", "Bridal Sets", "Long Haram",
  "Choker", "Traditional"
];

const PRICE_RANGES = [
  { label: "Under ₹10,000", min: 0, max: 10000 },
  { label: "₹10,000 – ₹25,000", min: 10000, max: 25000 },
  { label: "₹25,000 – ₹50,000", min: 25000, max: 50000 },
  { label: "₹50,000 – ₹1,00,000", min: 50000, max: 100000 },
  { label: "Above ₹1,00,000", min: 100000, max: Infinity },
];

const SORT_OPTIONS = [
  { label: "Default", value: "default" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Top Rated", value: "rating" },
  { label: "Most Popular", value: "reviews" },
];

export default function FilterPage({ addToCart }) {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  // Filter state
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState(null);
  const [sortBy, setSortBy] = useState("default");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchProducts().then(data => {
      setAllProducts(data);
      setLoading(false);
    });
  }, []);

  // Toggle helper
  const toggle = (list, setList, value) => {
    setList(prev =>
      prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]
    );
  };

  // Compute filtered + sorted products
  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.categoryName?.toLowerCase().includes(q)
      );
    }

    // Material filter
    if (selectedMaterials.length > 0) {
      result = result.filter(p => selectedMaterials.includes(p.material));
    }

    // Color filter
    if (selectedColors.length > 0) {
      result = result.filter(p => selectedColors.includes(p.color));
    }

    // Category filter
    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.categoryName));
    }

    // Price range filter
    if (selectedPriceRange) {
      result = result.filter(p =>
        p.price >= selectedPriceRange.min && p.price < selectedPriceRange.max
      );
    }

    // Sort
    if (sortBy === "price_asc") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "price_desc") result.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    else if (sortBy === "reviews") result.sort((a, b) => (b.reviewsCount || 0) - (a.reviewsCount || 0));

    return result;
  }, [allProducts, selectedMaterials, selectedColors, selectedCategories, selectedPriceRange, sortBy, searchQuery]);

  const activeFilterCount =
    selectedMaterials.length + selectedColors.length + selectedCategories.length +
    (selectedPriceRange ? 1 : 0);

  const clearAllFilters = () => {
    setSelectedMaterials([]);
    setSelectedColors([]);
    setSelectedCategories([]);
    setSelectedPriceRange(null);
    setSortBy("default");
    setSearchQuery("");
  };

  const FilterPanel = () => (
    <div>
      {/* Search */}
      <div className="mb-4">
        <Form.Control
          type="text"
          placeholder="🔍 Search jewellery..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          style={{ borderColor: '#D4AF37', borderRadius: '10px' }}
        />
      </div>

      {/* Sort */}
      <div className="mb-4">
        <h6 className="fw-bold mb-2" style={{ color: '#7A0016', letterSpacing: '0.5px' }}>SORT BY</h6>
        <Form.Select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          style={{ borderColor: '#e0e0e0', borderRadius: '8px', fontSize: '0.9rem' }}
        >
          {SORT_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </Form.Select>
      </div>

      <hr />

      {/* Color Filter */}
      <div className="mb-4">
        <h6 className="fw-bold mb-3" style={{ color: '#7A0016', letterSpacing: '0.5px' }}>METAL COLOUR</h6>
        <div className="d-flex flex-wrap gap-2">
          {COLOR_OPTIONS.map(color => {
            const colorMap = {
              "Gold": "#D4AF37",
              "Rose Gold": "#B76E79",
              "Antique Gold": "#C49A00",
              "Silver": "#C0C0C0",
              "Antique Silver": "#8A8A8A",
            };
            const isSelected = selectedColors.includes(color);
            return (
              <button
                key={color}
                onClick={() => toggle(selectedColors, setSelectedColors, color)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  border: isSelected ? '2px solid #7A0016' : '1.5px solid #ddd',
                  background: isSelected ? '#FFF5F5' : 'white',
                  cursor: 'pointer',
                  fontSize: '0.82rem',
                  fontWeight: isSelected ? '600' : '400',
                  transition: 'all 0.2s'
                }}
              >
                <span style={{
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  background: colorMap[color] || '#aaa',
                  border: '1px solid rgba(0,0,0,0.15)',
                  flexShrink: 0
                }} />
                {color}
              </button>
            );
          })}
        </div>
      </div>

      <hr />

      {/* Material Filter */}
      <div className="mb-4">
        <h6 className="fw-bold mb-3" style={{ color: '#7A0016', letterSpacing: '0.5px' }}>MATERIAL</h6>
        {MATERIAL_OPTIONS.map(mat => (
          <Form.Check
            key={mat}
            type="checkbox"
            id={`mat-${mat}`}
            label={mat}
            checked={selectedMaterials.includes(mat)}
            onChange={() => toggle(selectedMaterials, setSelectedMaterials, mat)}
            className="mb-2"
            style={{ fontSize: '0.9rem' }}
          />
        ))}
      </div>

      <hr />

      {/* Category Filter */}
      <div className="mb-4">
        <h6 className="fw-bold mb-3" style={{ color: '#7A0016', letterSpacing: '0.5px' }}>CATEGORY</h6>
        <div className="d-flex flex-wrap gap-2">
          {CATEGORY_OPTIONS.map(cat => {
            const isSelected = selectedCategories.includes(cat);
            return (
              <button
                key={cat}
                onClick={() => toggle(selectedCategories, setSelectedCategories, cat)}
                style={{
                  padding: '5px 12px',
                  borderRadius: '20px',
                  border: isSelected ? '2px solid #7A0016' : '1.5px solid #ddd',
                  background: isSelected ? '#7A0016' : 'white',
                  color: isSelected ? 'white' : '#333',
                  cursor: 'pointer',
                  fontSize: '0.82rem',
                  fontWeight: '500',
                  transition: 'all 0.2s'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <hr />

      {/* Price Range */}
      <div className="mb-4">
        <h6 className="fw-bold mb-3" style={{ color: '#7A0016', letterSpacing: '0.5px' }}>PRICE RANGE</h6>
        {PRICE_RANGES.map(range => (
          <Form.Check
            key={range.label}
            type="radio"
            id={`price-${range.label}`}
            name="priceRange"
            label={range.label}
            checked={selectedPriceRange?.label === range.label}
            onChange={() => setSelectedPriceRange(
              selectedPriceRange?.label === range.label ? null : range
            )}
            className="mb-2"
            style={{ fontSize: '0.9rem' }}
          />
        ))}
      </div>

      {activeFilterCount > 0 && (
        <Button
          variant="outline-danger"
          className="w-100"
          onClick={clearAllFilters}
          style={{ borderRadius: '10px' }}
        >
          ✕ Clear All Filters ({activeFilterCount})
        </Button>
      )}
    </div>
  );

  return (
    <div style={{ background: '#FFFAF5', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #7A0016 0%, #A52A2A 50%, #7A0016 100%)',
        padding: '50px 0 40px',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', margin: 0 }}>
          Filter & Shop
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '8px', fontSize: '1rem' }}>
          Find the perfect jewellery by material, colour &amp; more
        </p>
      </div>

      <Container className="py-4">
        {/* Mobile Filter Button */}
        <div className="d-flex justify-content-between align-items-center mb-3 d-md-none">
          <span className="text-muted">{filteredProducts.length} products found</span>
          <Button
            className="btn-maroon d-flex align-items-center gap-2"
            onClick={() => setShowMobileFilter(true)}
          >
            ⚙ Filters
            {activeFilterCount > 0 && (
              <Badge bg="warning" text="dark" className="rounded-pill">{activeFilterCount}</Badge>
            )}
          </Button>
        </div>

        {/* Active Filter Chips */}
        {(selectedMaterials.length > 0 || selectedColors.length > 0 || selectedCategories.length > 0 || selectedPriceRange) && (
          <div className="d-flex flex-wrap gap-2 mb-3">
            {selectedColors.map(c => (
              <Badge key={c} bg="warning" text="dark" className="px-3 py-2 rounded-pill" style={{ cursor: 'pointer', fontSize: '0.82rem' }}
                onClick={() => toggle(selectedColors, setSelectedColors, c)}>
                🎨 {c} ✕
              </Badge>
            ))}
            {selectedMaterials.map(m => (
              <Badge key={m} bg="secondary" className="px-3 py-2 rounded-pill" style={{ cursor: 'pointer', fontSize: '0.82rem' }}
                onClick={() => toggle(selectedMaterials, setSelectedMaterials, m)}>
                💎 {m} ✕
              </Badge>
            ))}
            {selectedCategories.map(c => (
              <Badge key={c} bg="dark" className="px-3 py-2 rounded-pill" style={{ cursor: 'pointer', fontSize: '0.82rem' }}
                onClick={() => toggle(selectedCategories, setSelectedCategories, c)}>
                🏷 {c} ✕
              </Badge>
            ))}
            {selectedPriceRange && (
              <Badge bg="info" text="dark" className="px-3 py-2 rounded-pill" style={{ cursor: 'pointer', fontSize: '0.82rem' }}
                onClick={() => setSelectedPriceRange(null)}>
                ₹ {selectedPriceRange.label} ✕
              </Badge>
            )}
            <button
              onClick={clearAllFilters}
              style={{ background: 'none', border: 'none', color: '#7A0016', fontWeight: '600', cursor: 'pointer', fontSize: '0.85rem', padding: '2px 8px' }}
            >
              Clear All
            </button>
          </div>
        )}

        <Row>
          {/* DESKTOP SIDEBAR */}
          <Col md={3} className="d-none d-md-block">
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              position: 'sticky',
              top: '80px',
              maxHeight: 'calc(100vh - 100px)',
              overflowY: 'auto'
            }}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold mb-0" style={{ color: '#7A0016', fontFamily: 'Playfair Display' }}>
                  Filters
                </h5>
                {activeFilterCount > 0 && (
                  <Badge bg="danger" className="rounded-pill">{activeFilterCount}</Badge>
                )}
              </div>
              <FilterPanel />
            </div>
          </Col>

          {/* PRODUCT GRID */}
          <Col md={9}>
            <div className="d-none d-md-flex justify-content-between align-items-center mb-3">
              <span className="text-muted">
                <strong style={{ color: '#2C2C2C' }}>{filteredProducts.length}</strong> products found
                {activeFilterCount > 0 && <span className="ms-1">(filtered)</span>}
              </span>
            </div>

            {loading ? (
              <div className="text-center py-5">
                <Spinner animation="border" style={{ color: '#D4AF37' }} />
                <p className="mt-3 text-muted">Loading products...</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-5">
                <div style={{ fontSize: '3rem' }}>💎</div>
                <h4 className="text-muted mt-3">No products match your filters</h4>
                <p className="text-muted">Try adjusting or clearing your filter selection.</p>
                <Button className="btn-gold mt-2" onClick={clearAllFilters}>Clear Filters</Button>
              </div>
            ) : (
              <Row>
                {filteredProducts.map(product => (
                  <Col lg={4} md={6} sm={6} key={product.id} className="mb-4">
                    <ProductCard product={product} onAddToCart={addToCart} />
                  </Col>
                ))}
              </Row>
            )}
          </Col>
        </Row>
      </Container>

      {/* MOBILE FILTER OFFCANVAS */}
      <Offcanvas show={showMobileFilter} onHide={() => setShowMobileFilter(false)} placement="start">
        <Offcanvas.Header closeButton style={{ borderBottom: '1px solid #eee' }}>
          <Offcanvas.Title style={{ fontFamily: 'Playfair Display', color: '#7A0016' }}>
            Filters {activeFilterCount > 0 && <Badge bg="danger" className="ms-2">{activeFilterCount}</Badge>}
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <FilterPanel />
        </Offcanvas.Body>
      </Offcanvas>

      <Footer />
    </div>
  );
}
