import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3000/api/auth/login", {
        username,
        password,
      });

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch {
      alert("Invalid login - use Krunal / Krunal");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>K72 Login</h1>

      <form onSubmit={handleLogin} style={styles.form}>
        <label>Username</label>
        <input type="text" required onChange={(e) => setUsername(e.target.value)} />

        <label>Password</label>
        <input type="password" required onChange={(e) => setPassword(e.target.value)} />

        <button type="submit" style={styles.button}>Login</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "60px"
  },
  title: {
    color: "#046A38",
    fontSize: "32px"
  },
  form: {
    width: "320px",
    margin: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    padding: "20px",
    borderRadius: "8px",
    backgroundColor: "#ffffff",
    border: "2px solid #046A38"
  },
  button: {
    marginTop: "10px"
  }
};
