import { useState, useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import { Outlet, useNavigate } from "react-router-dom";
import { Container, Button, Modal, Form, Navbar, Nav } from "react-bootstrap";

const AdminDashboard = () => {
  const [showProfile, setShowProfile] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [adminData, setAdminData] = useState({
    id: "",
    name: "",
    email: "",
    address: "",
  });

  const [originalData, setOriginalData] = useState({});
  const [message, setMessage] = useState("");

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
  });
  const [passMessage, setPassMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const adminId = localStorage.getItem("id");

        if (!adminId) {
          navigate("/login");
          return;
        }

        const res = await fetch(`http://localhost:5000/api/users/${adminId}`);
        const data = await res.json();

        setAdminData(data.user);
        setOriginalData(data.user);
      } catch (error) {
        console.error("Error fetching admin:", error);
      }
    };

    fetchAdmin();
  }, [navigate]);

  const saveChanges = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/users/updateUser/${adminData.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(adminData),
        }
      );

      const data = await res.json();
      setMessage(data.message || "Profile updated successfully!");

      setIsEditing(false);
      setOriginalData(adminData);
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  const cancelEditing = () => {
    setAdminData(originalData);
    setIsEditing(false);
  };

  const changePassword = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/users/changePassword/${adminData.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(passwordData),
        }
      );

      const data = await res.json();
      setPassMessage(data.message);

      if (res.ok) {
        setPasswordData({ oldPassword: "", newPassword: "" });
        setTimeout(() => setShowPasswordModal(false), 1000);
      }
    } catch (error) {
      console.error("Password update failed:", error);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "20px" }}>
        <Navbar bg="light" expand="lg" className="mb-4 shadow-sm">
          <Container>
            <Navbar.Brand>Admin Dashboard</Navbar.Brand>
            <Nav className="ms-auto">
              <Button
                variant="outline-primary"
                onClick={() => setShowProfile(true)}
              >
                <i className="bi bi-person-circle"></i> Profile
              </Button>
            </Nav>
          </Container>
        </Navbar>

        <Outlet />
      </div>

      <Modal
        show={showProfile}
        onHide={() => setShowProfile(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Admin Profile</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {message && <p className="text-success">{message}</p>}

          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                disabled={!isEditing}
                type="text"
                value={adminData.name}
                onChange={(e) =>
                  setAdminData({ ...adminData, name: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                disabled={!isEditing}
                type="email"
                value={adminData.email}
                onChange={(e) =>
                  setAdminData({ ...adminData, email: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                disabled={!isEditing}
                as="textarea"
                rows={2}
                value={adminData.address}
                onChange={(e) =>
                  setAdminData({ ...adminData, address: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          {!isEditing ? (
            <>
              <Button variant="danger" onClick={logout}>
                Logout
              </Button>

              <Button variant="primary" onClick={() => setIsEditing(true)}>
                Update Profile
              </Button>

              <Button
                variant="warning"
                onClick={() => setShowPasswordModal(true)}
              >
                Change Password
              </Button>
            </>
          ) : (
            <>
              <Button variant="secondary" onClick={cancelEditing}>
                Cancel
              </Button>

              <Button variant="success" onClick={saveChanges}>
                Save Changes
              </Button>
            </>
          )}
        </Modal.Footer>
      </Modal>

      <Modal
        show={showPasswordModal}
        onHide={() => setShowPasswordModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Change Password</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {passMessage && <p className="text-success">{passMessage}</p>}

          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Old Password</Form.Label>
              <Form.Control
                type="password"
                value={passwordData.oldPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    oldPassword: e.target.value,
                  })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>New Password</Form.Label>
              <Form.Control
                type="password"
                value={passwordData.newPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    newPassword: e.target.value,
                  })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowPasswordModal(false)}
          >
            Cancel
          </Button>

          <Button variant="success" onClick={changePassword}>
            Update Password
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
