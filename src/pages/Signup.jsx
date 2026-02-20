import { useState } from "react";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiCheckCircle,
} from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF} from "react-icons/fa";
import "../styles/auth.css";
import { isValidEmail, isValidPassword } from "../utils/validation";

function Signup() {
  // User input states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Password  toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Error message
  const [error, setError] = useState("");

  // Button loading & success states
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Handle signup form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Name validation
    if (name.trim() === "") {
      setError("Please enter your name");
      return;
    }

    // Email validation
    if (!isValidEmail(email)) {
      setError("Please enter a valid email");
      return;
    }

    // Password strength validation
    if (!isValidPassword(password)) {
      setError(
        "Password must be at least 6 characters and contain one uppercase letter and one number"
      );
      return;
    }

    // Confirm password match check
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // Clear error & start loading
    setError("");
    setIsLoading(true);

    // Fake API call delay for demo purpose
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
      {/*  title */}
      <h3 className="auth-title">Create Account</h3>
      <p className="auth-subtitle">Sign up to get started</p>

      {/* Error message */}
      {error && <p className="error-text">{error}</p>}

      {/* Signup form */}
      <form onSubmit={handleSubmit}>
        {/* FULL NAME */}
        <div className="input-wrapper">
          <FiUser className="input-icon" />
          <input
            type="text"
            placeholder="Full name"
            className="form-input with-icon"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* EMAIL */}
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

        {/* PASSWORD */}
        <div className="input-wrapper">
          <FiLock className="input-icon" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Create password"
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

        {/* CONFIRM PASSWORD */}
        <div className="input-wrapper">
          <FiLock className="input-icon" />
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm password"
            className="form-input with-icon"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {/* Show / Hide confirm password */}
          <span
            className="password-toggle"
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
          >
            {showConfirmPassword ? <FiEye /> : <FiEyeOff />}
          </span>
        </div>

        {/* SIGNUP BUTTON */}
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
              <span>Sign-Up Successful</span>
            </span>
          ) : (
            // Normal state
            "Signup"
          )}
        </button>
      </form>

      {/* Social  buttons */}
     <div className="social-buttons">
       <button className="social-btn google">
         <FcGoogle size={20} />
         <span>Signup with Google</span>
       </button>
     
       <button className="social-btn facebook">
         <FaFacebookF size={18} />
         <span>Signup with Facebook</span>
       </button>
     
       
     </div>
    </div>
  );
}

export default Signup;
