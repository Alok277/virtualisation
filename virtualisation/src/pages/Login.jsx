import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { useAuth } from "../context/AuthContext";
import api from "../apis/axios";
import { LOGIN } from "../apis/endPoints";
import { useToast } from "../context/ToastContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login, setUser } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await api.post(LOGIN, { email, password });
      login(response?.data.token);
      setUser(response?.data?.user);
      navigate("/");
      console.log(response, "response");
      toast.success(response?.data?.message);
    } catch (err) {
      const message =
        err?.response?.data?.message || err?.message || "Login failed";

      setError(message);
    }
  };

  return (
    <>
      <div className="login-wrapper">
        <form className="login-card" onSubmit={handleSubmit}>
          <h2>Login</h2>

          {error && <p className="error">{error}</p>}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          <div className="login-links">
            <span onClick={() => navigate("/forgot-password")}>
              Forgot password?
            </span>
            <span onClick={() => navigate("/signup")}>Create account</span>
          </div>
        </form>
      </div>
    </>
  );
};

export default Login;
