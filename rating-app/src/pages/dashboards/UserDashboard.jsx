import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Modal, Form, Spinner } from "react-bootstrap";
import { PersonCircle } from "react-bootstrap-icons";

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showRating, setShowRating] = useState(false);
  const [selectedStore, setSelectedStore] = useState(null);

  const [ratingData, setRatingData] = useState({ rating: 1, comment: "" });

  const user_id = localStorage.getItem("id");

  const [showProfileModal, setShowProfileModal] = useState(false);
  const [userData, setUserData] = useState({});
  const [editable, setEditable] = useState(false);

  const [showPassModal, setShowPassModal] = useState(false);
  const [passForm, setPassForm] = useState({
    oldPass: "",
    newPass: "",
    confirmPass: "",
  });

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/store/get/storelist");
        const data = await res.json();
        setStores(data.storelist || []);
      } catch (error) {
        console.error("Error fetching stores:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStores();
  }, []);

  const fetchUserDetails = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/users/${user_id}`);
      const data = await res.json();
      setUserData(data.user);
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  };

  const handleOpenProfile = async () => {
    await fetchUserDetails();
    setEditable(false);
    setShowProfileModal(true);
  };

  const handleUpdateProfile = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/users/updateUser/${user_id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Profile updated successfully!");
        setEditable(false);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Update error:", error);
      alert("Error updating profile");
    }
  };

  const handleAddRating = (store) => {
    setSelectedStore(store);
    setRatingData({ rating: 1, comment: "" });
    setShowRating(true);
  };

  const submitRating = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/rating", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id,
          store_id: selectedStore.id,
          rating: ratingData.rating,
          comment: ratingData.comment,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Rating added successfully!");
        setShowRating(false);
      } else {
        alert(data.message || "Failed to add rating");
      }
    } catch (error) {
      console.error("Rating error:", error);
      alert("Server error");
    }
  };

  const handleOpenPasswordModal = () => {
    setPassForm({ oldPass: "", newPass: "", confirmPass: "" });
    setShowPassModal(true);
  };

  const submitPasswordChange = async () => {
    if (passForm.newPass !== passForm.confirmPass) {
      return alert("New passwords do not match");
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/auth/reset-password-direct/${user_id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(passForm),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Password updated successfully!");
        setShowPassModal(false);
      } else {
        alert(data.message || "Failed to update password");
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>User Dashboard</h2>

        <div>
          <Button className="me-3" variant="danger" onClick={handleOpenPasswordModal}>
            Change Password
          </Button>

          <PersonCircle
            size={40}
            className="text-primary"
            style={{ cursor: "pointer" }}
            onClick={handleOpenProfile}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center"><Spinner animation="border" /></div>
      ) : stores.length === 0 ? (
        <p className="text-center">No stores found</p>
      ) : (
        <Row>
          {stores.map((store) => (
            <Col md={4} key={store.id} className="mb-4">
              <Card className="shadow-lg rounded-4 h-100">
                <Card.Body>
                  <Card.Title className="text-primary fw-bold">{store.store_name}</Card.Title>
                  <p><strong>Email:</strong> {store.store_email}</p>
                  <p><strong>Address:</strong> {store.store_address}</p>
                  <p><strong>Avg Rating:</strong> {store.avg_rating ?? "No ratings yet"}</p>

                  <Button variant="success" size="sm" onClick={() => handleAddRating(store)}>
                    Add Rating
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
      <Modal show={showPassModal} onHide={() => setShowPassModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Change Password</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Old Password</Form.Label>
              <Form.Control
                type="password"
                value={passForm.oldPass}
                onChange={(e) =>
                  setPassForm({ ...passForm, oldPass: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>New Password</Form.Label>
              <Form.Control
                type="password"
                value={passForm.newPass}
                onChange={(e) =>
                  setPassForm({ ...passForm, newPass: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group>
              <Form.Label>Confirm New Password</Form.Label>
              <Form.Control
                type="password"
                value={passForm.confirmPass}
                onChange={(e) =>
                  setPassForm({ ...passForm, confirmPass: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowPassModal(false)}>
            Cancel
          </Button>

          <Button variant="primary" onClick={submitPasswordChange}>
            Update Password
          </Button>
        </Modal.Footer>
      </Modal>
      <Modal show={showProfileModal} onHide={() => setShowProfileModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>User Profile</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                disabled={!editable}
                value={userData?.name || ""}
                onChange={(e) => setUserData({ ...userData, name: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control 
                disabled={!editable}
                value={userData?.email || ""}
                onChange={(e) => setUserData({ ...userData, email: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                disabled={!editable}
                value={userData?.address || ""}
                onChange={(e) => setUserData({ ...userData, address: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          {!editable ? (
            <Button variant="primary" onClick={() => setEditable(true)}>Edit</Button>
          ) : (
            <Button variant="success" onClick={handleUpdateProfile}>Save</Button>
          )}

          <Button
            variant="danger"
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
          >
            Logout
          </Button>
        </Modal.Footer>
      </Modal>
      <Modal show={showRating} onHide={() => setShowRating(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Rating for {selectedStore?.store_name}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Rating</Form.Label>
              <Form.Select
                value={ratingData.rating}
                onChange={(e) =>
                  setRatingData({ ...ratingData, rating: parseInt(e.target.value) })
                }
              >
                {[1,2,3,4,5].map(v => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group>
              <Form.Label>Comment</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={ratingData.comment}
                onChange={(e) =>
                  setRatingData({ ...ratingData, comment: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowRating(false)}>
            Cancel
          </Button>

          <Button variant="primary" onClick={submitRating}>
            Submit Rating
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default UserDashboard;
