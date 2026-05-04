import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { registerUser } from "../services/api";
import "../styles/Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "CANDIDATE"
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async () => {
    if (
      !form.fullName ||
      !form.email ||
      !form.password
    ) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await registerUser(form);

      toast.success("Registration successful");
      setMessage("Account created successfully");

      setTimeout(() => {
        navigate("/login");
      }, 1200);

    } catch (error) {
      toast.error("Registration failed");
      setMessage("Unable to register");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">

      <div className="register-box">

        <div
          className="top-link"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </div>

        <p className="register-badge">
          Create Your Account
        </p>

        <h1>Join HireConnect</h1>

        <p>
          Start your journey as candidate or recruiter.
        </p>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
        >
          <option value="CANDIDATE">
            Candidate
          </option>

          <option value="RECRUITER">
            Recruiter
          </option>

          <option value="ADMIN">
            Admin
          </option>
        </select>

        <button
          className="register-btn"
          onClick={handleRegister}
          disabled={loading}
        >
          {loading ? "Creating..." : "Register"}
        </button>

        {message && (
          <p className="register-message">
            {message}
          </p>
        )}

        <div className="register-footer">
          Already have account?{" "}
          <span
            onClick={() => navigate("/login")}
          >
            Login Here
          </span>
        </div>

      </div>

    </div>
  );
}

export default Register;

