import { useEffect, useState } from "react";
import { Button, Modal, Form, Container, Row, Col, Alert, Card } from "react-bootstrap";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [showDetails, setShowDetails] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "USER",
  });

  // Fetch users
  const getUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users/getAllUsers");
      const data = await res.json();
      setUsers(data.userlist);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  // Add User
  const addUser = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      setMessage(data.message);

      if (response.ok) {
        setFormData({ name: "", email: "", password: "", address: "", role: "USER" });
        setShowForm(false);
        getUsers();
      }
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  // View User Details
  const viewDetails = (user) => {
    setSelectedUser(user);
    setShowDetails(true);
  };

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Users</h2>

      <Button variant="success" onClick={() => setShowForm(true)} className="mb-3">
        + Add User
      </Button>

      {message && <Alert variant="success">{message}</Alert>}

      {/* Add User Modal */}
      <Modal show={showForm} onHide={() => setShowForm(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="ADMIN">ADMIN</option>
                <option value="STORE_OWNER">STORE_OWNER</option>
                <option value="USER">USER</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowForm(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={addUser}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>

      {/* User List */}
      <Row>
        {users.length === 0 ? (
          <p>No users found</p>
        ) : (
          users.map((u) => (
            <Col md={4} key={u.id} className="mb-3">
              <Card className="shadow-sm">
                <Card.Body>
                  <Card.Title>{u.name}</Card.Title>
                  <Card.Text>
                    <strong>Role:</strong> {u.role} <br />
                    <strong>Email:</strong> {u.email}
                  </Card.Text>
                  <Button variant="info" size="sm" onClick={() => viewDetails(u)}>
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>

      {/* User Details Modal */}
      <Modal
        show={showDetails}
        onHide={() => setShowDetails(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>User Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedUser && (
            <div>
              <p><strong>Name:</strong> {selectedUser.name}</p>
              <p><strong>Email:</strong> {selectedUser.email}</p>
              <p><strong>Address:</strong> {selectedUser.address || "N/A"}</p>
              <p><strong>Role:</strong> {selectedUser.role}</p>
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

export default UserList;
