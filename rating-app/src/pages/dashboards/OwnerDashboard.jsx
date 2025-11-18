import { useEffect, useState } from "react";
import {
  Card,
  Button,
  Container,
  Row,
  Col,
  Spinner,
  Modal,
  Form,
} from "react-bootstrap";
import logout from "../../services/api";

const StoreOwnerDash = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showRating, setShowRating] = useState(false);
  const [showUpdate, setShowUpdate] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const [selectedStore, setSelectedStore] = useState(null);

  const [updateForm, setUpdateForm] = useState({
    store_name: "",
    store_email: "",
    store_address: "",
  });

  const [passForm, setPassForm] = useState({
    oldPass: "",
    newPass: "",
    confirmPass: "",
  });

  const owner_id = localStorage.getItem("id");
  useEffect(() => {
    const fetchStores = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/store/owner/${owner_id}`
        );
        const data = await res.json();
        setStores(data.stores || []);
      } catch (error) {
        console.error("Error fetching stores:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStores();
  }, []);

  const handleViewRating = (store) => {
    setSelectedStore(store);
    setShowRating(true);
  };

  const handleUpdateStore = (store) => {
    setSelectedStore(store);
    setUpdateForm({
      store_name: store.store_name || "",
      store_email: store.store_email || "",
      store_address: store.store_address || "",
    });
    setShowUpdate(true);
  };

  const submitUpdateStore = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/store/updateStore/${selectedStore.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updateForm),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Store updated successfully");
        setShowUpdate(false);

        setStores((prev) =>
          prev.map((s) =>
            s.id === selectedStore.id ? { ...s, ...updateForm } : s
          )
        );

        setSelectedStore(null);
      } else {
        alert(data.message || "Failed to update");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  const submitPasswordChange = async () => {
    if (passForm.newPass !== passForm.confirmPass) {
      return alert("New passwords do not match");
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/auth/changePassword/${owner_id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(passForm),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Password updated successfully");
        setShowPass(false);
        setPassForm({ oldPass: "", newPass: "", confirmPass: "" });
      } else {
        alert(data.message || "Failed to update password");
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <>
      <Container className="mt-4">
        <div className="text-end mb-3">
          <div className="dropdown">
            <Button
              className="btn btn-secondary dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
            >
              Profile
            </Button>

            <ul className="dropdown-menu dropdown-menu-end">
              <li>
                <button
                  className="dropdown-item"
                  onClick={() => setShowPass(true)}
                >
                  Change Password
                </button>
              </li>

              <li>
                <hr className="dropdown-divider" />
              </li>

              <li>
                <button className="dropdown-item text-danger" onClick={logout}>
                  Logout
                </button>
              </li>
            </ul>
          </div>
        </div>

        <h2 className="mb-4 text-center">Store Owner Dashboard</h2>

        {loading ? (
          <div className="text-center">
            <Spinner animation="border" />
          </div>
        ) : stores.length === 0 ? (
          <p className="text-center">No stores found</p>
        ) : (
          <Row>
            {stores.map((store) => (
              <Col md={4} key={store.id} className="mb-4">
                <Card className="shadow-lg rounded-4">
                  <Card.Body>
                    <Card.Title className="text-primary fw-bold">
                      {store.store_name}
                    </Card.Title>

                    <p>
                      <strong>Email:</strong> {store.store_email}
                    </p>
                    <p>
                      <strong>Address:</strong> {store.store_address}
                    </p>
                    <p>
                      <strong>Avg Rating:</strong> ⭐ {store.avg_rating || 0}
                    </p>

                    <div className="d-flex justify-content-between">
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleViewRating(store)}
                      >
                        View Ratings
                      </Button>

                      <Button
                        variant="warning"
                        size="sm"
                        onClick={() => handleUpdateStore(store)}
                      >
                        Update Store
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>

      <Modal
        show={showRating}
        onHide={() => setShowRating(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Store Ratings</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {selectedStore ? (
            <>
              <h5>{selectedStore.store_name}</h5>
              <p>
                <strong>Average Rating:</strong> ⭐{" "}
                {selectedStore.avg_rating || 0}
              </p>
            </>
          ) : (
            <p>No rating data</p>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowRating(false)}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal
        show={showUpdate}
        onHide={() => setShowUpdate(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Update Store</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Store Name</Form.Label>
              <Form.Control
                value={updateForm.store_name}
                onChange={(e) =>
                  setUpdateForm({
                    ...updateForm,
                    store_name: e.target.value,
                  })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Store Email</Form.Label>
              <Form.Control
                value={updateForm.store_email}
                onChange={(e) =>
                  setUpdateForm({
                    ...updateForm,
                    store_email: e.target.value,
                  })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Store Address</Form.Label>
              <Form.Control
                value={updateForm.store_address}
                onChange={(e) =>
                  setUpdateForm({
                    ...updateForm,
                    store_address: e.target.value,
                  })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowUpdate(false)}
          >
            Cancel
          </Button>
          <Button variant="primary" onClick={submitUpdateStore}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showPass} onHide={() => setShowPass(false)} centered>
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

            <Form.Group className="mb-3">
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
          <Button
            variant="secondary"
            onClick={() => setShowPass(false)}
          >
            Cancel
          </Button>
          <Button variant="primary" onClick={submitPasswordChange}>
            Update Password
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default StoreOwnerDash;
