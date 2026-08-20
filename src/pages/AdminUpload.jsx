import { useState } from 'react';
import axios from 'axios';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';

export default function AdminUpload() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [variant, setVariant] = useState("success");
  const [loading, setLoading] = useState(false);

  const upload = () => {
    if(!file) {
      setMsg("Please select a CSV file first");
      setVariant("danger");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    axios.post("https://jewellery-backend-unhf.onrender.com/api/admin/import-csv", formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
   .then(res => {
      setMsg(res.data);
      setVariant("success");
      setLoading(false);
    })
   .catch(err => {
      setMsg("Upload Failed: " + err.response?.data || err.message);
      setVariant("danger");
      setLoading(false);
    });
  }

  return (
    <Container className="py-5">
      <Card className="shadow-lg p-4 mx-auto" style={{maxWidth: '600px'}}>
        <h2 className="text-center text-maroon mb-4" style={{fontFamily: 'Playfair Display'}}>
          <i className="bi bi-upload me-2"></i> Upload Jewellery CSV
        </h2>

        <Alert variant="info">
          CSV Format: name,description,category,price,imageUrl,material,plating,occasion
        </Alert>

        <Form.Group className="mb-3">
          <Form.Label>Select CSV File</Form.Label>
          <Form.Control
            type="file"
            accept=".csv"
            onChange={e => setFile(e.target.files[0])}
          />
        </Form.Group>

        <Button
          onClick={upload}
          className="w-100 btn-gold"
          disabled={loading}
        >
          {loading? "Uploading..." : "Upload Products"}
        </Button>

        {msg && <Alert variant={variant} className="mt-3">{msg}</Alert>}
      </Card>
    </Container>
  );
}