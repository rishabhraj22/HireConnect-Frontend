import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../services/api";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await loginUser({
        email,
        password
      });

      const role =
        res.data.role || "CANDIDATE";

      const userId =
        res.data.userId ||
        res.data.id ||
        res.data.user?.id ||
        101;

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "email",
        email
      );

      localStorage.setItem(
        "role",
        role
      );

      localStorage.setItem(
        "userId",
        userId
      );

      toast.success(
        "Login successful"
      );

      setMessage("");

      if (role === "RECRUITER") {
        navigate("/dashboard");
      } else if (role === "ADMIN") {
        navigate("/admin-dashboard");
      } else {
        navigate("/candidate-dashboard");
      }

    } catch (error) {
      setMessage(
        "Invalid email or password"
      );

      toast.error(
        "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      <div className="login-box">

        <div
          className="top-link"
          onClick={() =>
            navigate("/")
          }
        >
          ← Back to Home
        </div>

        <p className="login-badge">
          Secure Access
        </p>

        <h1>Welcome Back</h1>

        <p>
          Login to continue your
          hiring journey.
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button
          className="login-btn"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading
            ? "Logging in..."
            : "Login"}
        </button>

        {message && (
          <p className="error-text">
            {message}
          </p>
        )}

        <div className="login-footer">
          Don’t have an account?{" "}
          <span
            onClick={() =>
              navigate(
                "/register"
              )
            }
          >
            Register Here
          </span>
        </div>

      </div>

    </div>
  );
}

export default Login;