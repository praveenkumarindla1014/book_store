import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    // Save credentials in localStorage
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPass", pass);
    localStorage.setItem("isLoggedIn", "true");

    alert("Signup successful! You are now logged in.");
    navigate("/home");
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <div className="auth-icon">📚</div>
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Join BookVerse Hub and start your reading journey</p>
        </div>

        <form onSubmit={handleSignup} className="auth-form">
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Create a password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <button type="submit" className="auth-button">
            <span>✨</span> Create Account
          </button>
        </form>

        <div className="auth-footer">
          <p className="auth-link-text">
            Already have an account? <Link to="/" className="auth-link">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
