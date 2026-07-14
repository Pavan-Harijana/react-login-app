import { useState } from "react";
import "./assets/App.css";

function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(
        "http://localhost:2020/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setUser(data.username);
      } else {
        setError(data.message || "Invalid username or password");
      }
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("Server not responding. Try again later.");
    }
  };

  return (
    <div className="login-container">
      <h2 className="heading">Login</h2>

      <form className="login-form" onSubmit={handleSubmit}>
        <label className="login-label">Username</label>

        <input
          className="login-input"
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label className="login-label">Password</label>

        <input
          className="login-input"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="login-button" type="submit">
          Login
        </button>
      </form>

      {error && <p className="login-error">{error}</p>}
    </div>
  );
}

export default Login;