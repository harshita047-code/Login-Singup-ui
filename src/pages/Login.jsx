import { useState } from "react";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiCheckCircle,
} from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF} from "react-icons/fa";
import "../styles/auth.css";

function Login() {
  // User input states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Password show / hide toggle
  const [showPassword, setShowPassword] = useState(false);

  // Button loading state (spinner)
  const [isLoading, setIsLoading] = useState(false);

  // Success button state
  const [isSuccess, setIsSuccess] = useState(false);

  // Error message state
  const [error, setError] = useState("");

  
  const handleSubmit = (e) => {
    e.preventDefault();

    //validation 
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }
    setError("");
    setIsLoading(true);

    // Fake API delay for demo purpose
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true); // show success state on button
      setTimeout(() => {
        setIsSuccess(false);
      }, 2000);
    }, 1500);
  };

  return (
    <div className="auth-card">
      {/* title */}
      <h3 className="auth-title">Welcome Back</h3>
      <p className="auth-subtitle">Login to your account</p>

      {/* Error message */}
      {error && <p className="error-text">{error}</p>}

      {/* Login form */}
      <form onSubmit={handleSubmit}>
        {/* EMAIL INPUT */}
        <div className="input-wrapper">
          <FiMail className="input-icon" />
          <input
            type="email"
            placeholder="Email address"
            className="form-input with-icon"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* PASSWORD INPUT */}
        <div className="input-wrapper">
          <FiLock className="input-icon" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="form-input with-icon"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Show / Hide password */}
          <span
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FiEye /> : <FiEyeOff />}
          </span>
        </div>

        {/* Forgot password  */}
        <div className="forgot-password">
          <a href="#">Forgot password?</a>
        </div>

        {/* LOGIN BUTTON */}
        <button
          type="submit"
          className={`btn-primary ${isSuccess ? "btn-success" : ""}`}
          disabled={isLoading || isSuccess}
        >
          {/* Loading state */}
          {isLoading ? (
            <div className="spinner"></div>
          ) : isSuccess ? (
            // Success state
            <span className="success-content">
              <FiCheckCircle size={18} />
              <span>Login Successful</span>
            </span>
          ) : (
            // Normal state
            "Login"
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="divider">Or continue with</div>

     {/* Social login buttons */}
<div className="social-buttons">
  <button className="social-btn google">
    <FcGoogle size={20} />
    <span>Login with Google</span>
  </button>

  <button className="social-btn facebook">
    <FaFacebookF size={18} />
    <span>Login with Facebook</span>
  </button>

  
</div>

    </div>
  );
}

export default Login;
