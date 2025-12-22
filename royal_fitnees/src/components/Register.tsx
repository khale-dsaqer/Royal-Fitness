import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const passwordRef = useRef<HTMLInputElement | null>(null);
  const confirmRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = () => {
    if (
      fullName.trim() === "" ||
      email.trim() === "" ||
      password.trim() === "" ||
      confirmPassword.trim() === ""
    ) {
      setError("⚠️ Please fill in all fields");
      return;
    }

    if (/^\d+$/.test(email)) {
      setError("❌ Email or username cannot be numbers only");
      return;
    }

    if (password.length < 6) {
      setError("❌ Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("❌ Passwords do not match");
      return;
    }

    // ✅ Save locally (Mock Register)
    const usersRaw = localStorage.getItem("users");
    const users = usersRaw ? JSON.parse(usersRaw) : [];

    const alreadyExists = users.some(
      (u: any) => u.email?.toLowerCase() === email.toLowerCase()
    );
    if (alreadyExists) {
      setError("❌ This email is already registered");
      return;
    }

    users.push({
      fullName,
      email,
      password, // (جامعيًا Mock فقط) - لا تستخدمها بحياة حقيقية
      createdAt: new Date().toISOString(),
    });

    localStorage.setItem("users", JSON.stringify(users));

    setError("");
    navigate("/", { replace: true }); // يرجع على Login
  };

  return (
    <section className="login gym-login" id="register">
      <div className="login-content">
        {/* TEXT SECTION */}
        <div className="login-text">
          <h1>Welcome to</h1>
          <h1>
            <span>Royal Fitness</span>
          </h1>
          <p>Create your account and start your journey.</p>

          {/* المطلوب منك حرفيًا */}
          <p style={{ marginTop: "2rem" }}>Welcome to the website name</p>
          <p>Log in</p>
        </div>

        {/* REGISTER BOX */}
        <div className="login-box">
          <h2>Register</h2>
          <p>Create a new account</p>

          <div className="login-inputs">
            {/* FULL NAME */}
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  // move to email
                  (e.currentTarget.parentElement?.children[1] as HTMLElement)?.focus?.();
                }
              }}
            />

            {/* EMAIL / USERNAME */}
            <input
              type="text"
              placeholder="Email or Username"
              value={email}
              onChange={(e) => {
                const value = e.target.value;
                if (/^[A-Za-z0-9@._-]*$/.test(value)) setEmail(value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") passwordRef.current?.focus();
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
                if (e.key === "Enter") confirmRef.current?.focus();
              }}
            />

            {/* CONFIRM PASSWORD */}
            <input
              ref={confirmRef}
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleRegister();
              }}
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button className="btn" onClick={handleRegister}>
            Create Account
          </button>

          <p className="switch">
            Already have an account?{" "}
            <span
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/")}
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Register;