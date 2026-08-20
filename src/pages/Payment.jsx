import { Container, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function Payment() {
  const order = JSON.parse(localStorage.getItem('lastOrder'));
  const navigate = useNavigate();

  const handlePayment = () => {
    const options = {
      key: "rzp_test_TJdc9T9H9HatWL", // PASTE YOUR TEST KEY HERE
      amount: order.total * 100, // Razorpay takes amount in paise. ₹100 = 10000 paise
      currency: "INR",
      name: "Sri Padma Jewellery",
      description: "Jewellery Order",
      image: "https://your-logo-url.png", // optional
      handler: function (response){
        // This runs when payment is SUCCESS
        alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
        localStorage.removeItem('cart');
        navigate('/order-success');
      },
      prefill: {
    name: "Test User",
    email: "test@test.com",
    contact: "9876543210" 
      },
      theme: {
        color: "#800020" // maroon theme
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  }

  return (
    <Container className="py-5 d-flex justify-content-center">
      <Card className="shadow-lg p-4" style={{maxWidth: '500px', borderTop: '5px solid #D4AF37'}}>
        <h3 className="text-maroon mb-3">Complete Payment</h3>
        <p><b>Total to Pay:</b> <span className="text-maroon fw-bold">₹{order?.total.toLocaleString()}</span></p>
        <p><b>Deliver to:</b> {order?.address}</p>
        
        <Button className="btn-gold w-100 mt-3" onClick={handlePayment}>
          Pay ₹{order?.total.toLocaleString()} with UPI/Card
        </Button>
        <p className="text-muted small mt-2 text-center">Test Mode: No real money will be deducted</p>
      </Card>
    </Container>
  )
}