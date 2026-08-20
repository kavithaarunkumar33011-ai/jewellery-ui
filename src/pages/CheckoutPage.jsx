import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom'; // add useNavigate

export default function CheckoutPage({ cart = [], setCart }) { // also pass setCart to clear cart
  const location = useLocation();
  const navigate = useNavigate(); // add this
  const isOnline = new URLSearchParams(location.search).get('payment') === 'online';

  const [form, setForm] = useState({name: '', phone: '', address: ''});
  const [addressConfirmed, setAddressConfirmed] = useState(false);
  const subtotal = cart.reduce((total, item) => total + (item.price * item.qty), 0);
  const shipping = subtotal > 5000 ? 0 : 150;
  const total = subtotal + shipping;

  const handleOrderadd = () => {
    if(!form.name || !form.phone || !form.address) {
      alert("Please fill all details");
      return;
    }
      setAddressConfirmed(true);
  }
const handleOrder = () => {
    if(!form.name || !form.phone || !form.address) {
      alert("Please fill all details");
      return;
    }
    // Calculate delivery date: 4 to 7 days from today
     setTimeout(() => {
      const today = new Date();
      const deliveryDate = new Date(today);
      deliveryDate.setDate(today.getDate() + 5);
      const deliveryDateStr = deliveryDate.toLocaleDateString('en-IN', { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'long',
        year: 'numeric'
      });

      const orderData = {
        ...form,
        items: cart,
        total,
        deliveryDate: deliveryDateStr,
        payment: isOnline ? 'Online' : 'COD'
      };
      localStorage.setItem('lastOrder', JSON.stringify(orderData));

      // THE IMPORTANT PART: 2 DIFFERENT FLOWS
      if(isOnline) {
        // FLOW 1: Go to Payment Gateway Page
        navigate('/payment'); 
      } else {
        // FLOW 2: COD - Direct to Success
        setCart([]);
        localStorage.removeItem('cart');
        navigate('/order-success'); 
      }
    }, 1500); // 1.5s delay to show "Address Confirmed"
  };
  return (
    <Container className="py-5">
      <h1 className="mb-4 text-maroon" style={{fontFamily: 'Playfair Display'}}>Checkout - Cash on Delivery</h1>
      <Row>
        {/* LEFT: FORM */}
        <Col lg={8}>
          <Card className="shadow-sm p-4">
            <h4 className="text-maroon mb-3">Delivery Details</h4>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control 
                  type="text" 
                  value={form.name}
                  onChange={(e) => setForm({...form, name: e.target.value})}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control 
                  type="tel" 
                  value={form.phone}
                  onChange={(e) => setForm({...form, phone: e.target.value})}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Full Address</Form.Label>
                <Form.Control 
                  as="textarea" 
                  rows={3}
                  value={form.address}
                  onChange={(e) => setForm({...form, address: e.target.value})}
                  required
                />
              </Form.Group>
              <Button className="btn-gold w-100 mt-3" onClick={handleOrderadd}
                disabled={addressConfirmed} // disable after clicking
>
  {addressConfirmed ? '✓ Address Confirmed' : 'Click to confirm'}
</Button>
            </Form>
          </Card>
        </Col>

        {/* RIGHT: ORDER SUMMARY */}
        <Col lg={4}>
          <Card className="shadow-sm sticky-top" style={{top: '20px'}}>
            <Card.Body>
              <h4 className="text-maroon mb-3">Order Summary</h4>
              {cart.map(item => (
                <div key={item.id} className="d-flex justify-content-between mb-2">
                  <span>{item.name} x{item.qty}</span>
                  <span>₹{(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
              <hr/>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
              </div>
              <div className="d-flex justify-content-between fw-bold fs-5">
                <span>Total</span>
                <span className="text-maroon">₹{total.toLocaleString()}</span>
              </div>
             <p className="text-success mt-3">
        <b>Payment Method:</b> {isOnline ? 'Online Payment - UPI/Card/Netbanking' : 'Cash on Delivery'}
      </p>

      <Button className="btn-gold w-100 mt-3" onClick={handleOrder}>
        {isOnline ? 'Pay Now' : 'Place Order - Pay on Delivery'}
      </Button>
      {/* ADD THIS ABOVE ↑↑↑ */}

            </Card.Body>
          </Card>
        </Col>
      </Row>

      <style>{`.text-maroon { color: #800020; } .btn-gold { background: #D4AF37; border: none; }`}</style>
    </Container>
  );
}