import { useState } from 'react';
import { Container, Card, Form, Button, Row, Col } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await registerUser({ username, email, password });
      alert("Registration Successful! Please Login.");
      navigate("/login");
    } catch (err) {
      alert("Registration Failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <Row className="w-100 justify-content-center">
        <Col xs={11} sm={8} md={5} lg={4}>
          <Card className="shadow-lg p-4 border-0" style={{ borderRadius: '16px' }}>
            <div className="text-center mb-4">
              <h2 style={{ fontFamily: 'Playfair Display', color: '#7A0016' }}>Create Account</h2>
              <p className="text-muted small">Join Sri Padma Jewellery today</p>
            </div>
            <Form onSubmit={handleRegister}>
              <Form.Group className="mb-3">
                <Form.Label>Username</Form.Label>
                <Form.Control
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="Choose a username"
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter email"
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Create a password"
                  required
                />
              </Form.Group>
              <Button type="submit" className="w-100 mb-3 btn-gold py-2" disabled={loading}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </Button>
              <p className="text-center mb-0">Already have account? <Link to="/login">Login</Link></p>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}