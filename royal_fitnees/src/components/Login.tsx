import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const passwordRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (email.trim() === "" || password.trim() === "") {
      setError("⚠️ Please enter email/username and password");
      return;
    }

    if (/^\d+$/.test(email)) {
      setError("❌ Username or email cannot be numbers only");
      return;
    }

    setError("");
    navigate("/home", { replace: true });
  };

  return (
    <section className="login gym-login" id="login">
      <div className="login-content">
        {/* TEXT SECTION */}
        <div className="login-text">
          <h1>Train Hard.</h1>
          <h1>
            <span>Stay Strong.</span>
          </h1>
          <p>Log in and continue your journey with Royal Fitness</p>
        </div>

        {/* LOGIN BOX */}
        <div className="login-box">
          <h2>Login</h2>
          <p>Welcome back to Royal Fitness</p>

          <div className="login-inputs">
            {/* EMAIL / USERNAME */}
            <input
              type="text"
              placeholder="Email or Username"
              value={email}
              onChange={(e) => {
                const value = e.target.value;

                if (/^[A-Za-z0-9@._-]*$/.test(value)) {
                  setEmail(value);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  passwordRef.current?.focus();
                }
              }}
            />

            {/* PASSWORD */}
            <input
              ref={passwordRef}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleLogin();
                }
              }}
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button className="btn" onClick={handleLogin}>
            Login
          </button>

         <p className="switch">
  Don’t have an account?{" "}
  <span style={{ cursor: "pointer" }} onClick={() => navigate("/register")}>
    Register
  </span>
</p>
        </div>
      </div>
    </section>
  );
}

export default Login;
