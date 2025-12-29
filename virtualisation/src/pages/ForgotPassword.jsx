import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import "./ForgotPassword.css";
import api from "../apis/axios";
import { FORGOTPASSWORD } from "../apis/endPoints";
import { useToast } from "../context/ToastContext";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();
  const toast = useToast();
  console.log(msg, "msg");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (email) {
      try {
        const response = await api.post(FORGOTPASSWORD, { email });
        const message = await response.data.message;
        setMsg(message);
      } catch (error) {
        setError(error.response?.data?.message);
        toast.error(error.response?.data?.message || "Server error");
      }
    }
  };

  return (
    <div className="login-wrapper">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Forgot Password</h2>

        {/* ✅ Wrap input + error in relative container */}
        <div className={`input-group ${error ? "has-error" : ""}`}>
          <input
            type="email"
            placeholder="Enter registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {error ? (
            <p className="field-error">{error}</p>
          ) : (
            <p className="field-msg">{msg}</p>
          )}
        </div>

        <button type="submit">Send Reset Link</button>
        <p onClick={() => navigate("/login")} className="hint">
          Back to <span>Login</span>
        </p>
      </form>
    </div>
  );
};

export default ForgotPassword;
