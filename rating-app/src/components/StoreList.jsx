import { useEffect, useState } from "react";
import { Button, Card, Container, Row, Col, Modal, Form, Alert } from "react-bootstrap";

export const StoreList = () => {
  const [store, setStore] = useState([]);
  const [showForm, setShowForm] = useState(false); 
  const [message, setMessage] = useState("");
  const [showDetails, setShowDetails] = useState(false);
  const [selectedStore, setSelectedStore] = useState(null);

  const [formData, setFormData] = useState({
    store_name: "",
    owner_id: "",
    store_email: "",
    store_address: "",
  });
  const getStore = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/store/get/storelist");
      const data = await res.json();
      setStore(data.storelist);
    } catch (error) {
      console.error("Error fetching stores:", error);
    }
  };

  useEffect(() => {
    getStore();
  }, []);
  const addStore = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/store/addStore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      setMessage(data.message);

      if (response.ok) {
        setFormData({ store_name: "", owner_id: "", store_email: "", store_address: "" });
        setShowForm(false);
        getStore(); 
      }
    } catch (error) {
      console.error("Error adding store:", error);
    }
  };

  // View Store Details
  const viewDetails = (store) => {
    setSelectedStore(store);
    setShowDetails(true);
  };

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Stores</h2>

      <Button variant="success" onClick={() => setShowForm(true)} className="mb-3">
        + Add Store
      </Button>

      {message && <Alert variant="success">{message}</Alert>}

      {/* Add Store Form */}
      <Modal show={showForm} onHide={() => setShowForm(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Store</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Store Name</Form.Label>
              <Form.Control
                type="text"
                value={formData.store_name}
                onChange={(e) => setFormData({ ...formData, store_name: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Owner ID</Form.Label>
              <Form.Control
                type="text"
                value={formData.owner_id}
                onChange={(e) => setFormData({ ...formData, owner_id: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Store Email</Form.Label>
              <Form.Control
                type="email"
                value={formData.store_email}
                onChange={(e) => setFormData({ ...formData, store_email: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Store Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={formData.store_address}
                onChange={(e) => setFormData({ ...formData, store_address: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowForm(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={addStore}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Store List */}
      <Row>
        {store.length === 0 ? (
          <p>No stores found</p>
        ) : (
          store.map((s) => (
            <Col md={4} key={s.id} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <Card.Title>{s.store_name}</Card.Title>
                  <Card.Text>
                    <strong>Email:</strong> {s.store_email} <br />
                    <strong>Address:</strong> {s.store_address}
                  </Card.Text>
                  <Button variant="info" size="sm" onClick={() => viewDetails(s)}>
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>

      {/* Store Details Modal */}
      <Modal
        show={showDetails}
        onHide={() => setShowDetails(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Store Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedStore && (
            <div>
              <p><strong>Name:</strong> {selectedStore.store_name}</p>
              <p><strong>Email:</strong> {selectedStore.store_email}</p>
              <p><strong>Address:</strong> {selectedStore.store_address}</p>
              <p><strong>Average Rating:</strong> {selectedStore.avg_rating ?? "No ratings yet"}</p>
              <p><strong>Owner ID:</strong> {selectedStore.owner_id}</p>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDetails(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};
