import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Invalid credentials");
        return;
      }

      setMessage("Login successful");

      localStorage.setItem("token", data.token);
      localStorage.setItem("id", data.user.id);
      localStorage.setItem("role", data.user.role);

      setFormData({ email: "", password: "" });

      setTimeout(() => {
        const role = data.user.role;
        if (role === "ADMIN") window.location.href = "/admin";
        else if (role === "STORE_OWNER")
          window.location.href = "/storeownerDashboard";
        else window.location.href = "/userDashboard";
      }, 800);
    } catch (error) {
      setMessage("Server error or wrong credentials");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg p-4 rounded-4"
        style={{ width: "380px" }}
      >
        <h3 className="text-center mb-3 text-primary">Login</h3>

        <form onSubmit={handleLoginSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="fw-semibold">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control rounded-3"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-1">
            <label htmlFor="password" className="fw-semibold">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control rounded-3"
              placeholder="Enter your password"
              required
            />
          </div>

          {/* Forgot Password link */}
          <div className="text-end mb-3">
            <a
              href="/forgotpassword"
              className="text-decoration-none small text-primary"
            >
              Forgot Password?
            </a>
          </div>

          {message && (
            <p className="text-center text-danger small">{message}</p>
          )}

          <button type="submit" className="btn btn-primary w-100 rounded-3">
            Login
          </button>
        </form>

        <div className="text-center mt-3">
          <p className="m-0">Don't have an account?</p>
          <a
            href="/signup"
            className="btn btn-outline-secondary mt-2 rounded-3 w-100"
          >
            Create Account
          </a>
        </div>
      </div>
    </div>
  );
}

export default Login;
