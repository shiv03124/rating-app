import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      console.log(data);
      
      if (!response.ok) {
        setMessage(data.message || "Error sending reset email");
      } else {
        setMessage("Reset link sent to your email!");
        
        
      }

    } catch (error) {
      setMessage("Server error. Try again.");
    } 
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">

      <div className="card shadow-lg p-4 rounded-4" style={{ width: "380px" }}>
        <h3 className="text-center text-primary">Forgot Password</h3>
        <p className="text-center small text-muted">
          Enter your registered email to receive a reset link.
        </p>

        <form onSubmit={handleForgotSubmit}>
          <div className="mb-3">
            <label className="fw-semibold">Email</label>
            <input
              type="email"
              className="form-control rounded-3"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {message && (
            <p className="text-center small text-info">{message}</p>
          )}

          <button
            type="submit"
            className="btn btn-primary w-100 rounded-3"
          >
          </button>
        </form>

        <div className="text-center mt-3">
          <a href="/login" className="text-decoration-none small">
            ← Back to Login
          </a>
        </div>
      </div>

    </div>
  );
}

export default ForgotPassword;
