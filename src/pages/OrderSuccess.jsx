import { Container, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function OrderSuccess() {
  const order = JSON.parse(localStorage.getItem('lastOrder'));

  if(!order) {
    return <Container className="py-5 text-center"><Link to="/"><Button>Go Home</Button></Link></Container>
  }

  return (
    <Container className="py-5 d-flex justify-content-center">
      <Card className="shadow-lg p-4 text-center" style={{maxWidth: '600px', borderTop: '5px solid #D4AF37'}}>
        <h1 className="text-success mb-3">✓ Order Placed Successfully!</h1>
        <p className="text-muted">Thank you, {order.name}! Your jewellery is on its way.</p>
        <hr/>
        
        <div className="text-start">
          <p><b>Payment Method:</b> {order.payment === 'COD' ? 'Cash on Delivery' : 'Online Paid'}</p>
          <p><b>Total Amount:</b> <span className="text-maroon fw-bold">₹{order.total.toLocaleString()}</span></p>
          <p><b>Delivery Address:</b> {order.address}</p>
          <p><b>Expected Delivery:</b> <span className="text-maroon fw-semibold">{order.deliveryDate}</span></p>
          <p><b>Contact:</b> {order.phone}</p>
        </div>

        <div className="alert alert-warning mt-3">
          {order.payment === 'COD' 
            ? 'Please keep cash ready for delivery.' 
            : 'Payment received. Order confirmed.'}
        </div>

        <Link to="/"><Button className="btn-gold w-100 mt-3">Continue Shopping</Button></Link>

        <style>{`.text-maroon { color: #800020; } .btn-gold { background: #D4AF37; border: none; }`}</style>
      </Card>
    </Container>
  );
}