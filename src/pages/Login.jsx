import { useState } from 'react';
import { Container, Card, Form, Button, Row, Col } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api';

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await loginUser(username, password);
      localStorage.setItem("token", res.token);
      localStorage.setItem("role", res.role);
      localStorage.setItem("username", res.username);
      alert("Welcome back, " + res.username + "!");
      navigate("/");
    } catch (err) {
      alert("Login failed. Please try again.");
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
              <h2 style={{ fontFamily: 'Playfair Display', color: '#7A0016' }}>Welcome Back</h2>
              <p className="text-muted small">Sign in to your Sri Padma account</p>
            </div>
            <Form onSubmit={handleLogin}>
              <Form.Group className="mb-3">
                <Form.Label>Username</Form.Label>
                <Form.Control
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="Enter username"
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                />
              </Form.Group>
              <Button type="submit" className="w-100 mb-3 btn-gold py-2" disabled={loading}>
                {loading ? 'Signing in...' : 'Login'}
              </Button>
              <p className="text-center mb-0">New here? <Link to="/register">Create Account</Link></p>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}