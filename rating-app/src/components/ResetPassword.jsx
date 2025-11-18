import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function ResetPassword() {
  const { token } = useParams();
  const [valid, setValid] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({ newPass: "", confirmPass: "" });

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/auth/verify-reset/${token}`);
        const data = await res.json();
        setValid(data.valid);
      } catch {
        setValid(false);
      } 
    };
    verify();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:5000/api/auth/reset-password/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setMessage(data.message);

      if (res.ok) {
        setTimeout(() => (window.location.href = "/login"), 1500);
      }
    } catch {
      setMessage("Something went wrong");
    }
  };


  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4 rounded-4" style={{ width: "380px" }}>
        <h3 className="text-center text-primary">Reset Password</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>New Password</label>
            <input
              type="password"
              className="form-control"
              value={form.newPass}
              onChange={(e) => setForm({ ...form, newPass: e.target.value })}
              required
            />
          </div>

          <div className="mb-3">
            <label>Confirm Password</label>
            <input
              type="password"
              className="form-control"
              value={form.confirmPass}
              onChange={(e) => setForm({ ...form, confirmPass: e.target.value })}
              required
            />
          </div>

          {message && <p className="text-center small text-info">{message}</p>}

          <button className="btn btn-primary w-100" type="submit">
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
