import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.title}>K72</h2>

      {token && (
        <div style={styles.links}>
          <Link to="/dashboard" style={styles.link}>Dashboard</Link>
          <Link to="/summary" style={styles.link}>Summary</Link>
          <Link to="/reports" style={styles.link}>Reports</Link>
          <button onClick={handleLogout} style={styles.logout}>Logout</button>
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    backgroundColor: "#046A38",
    color: "white",
    padding: "15px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  title: {
    fontSize: "24px",
    margin: 0,
    fontWeight: "bold"
  },
  links: {
    display: "flex",
    gap: "20px",
    alignItems: "center"
  },
  link: {
    color: "white",
    fontSize: "18px"
  },
  logout: {
    backgroundColor: "#C4B581",
    color: "#1E1E1E",
    padding: "7px 12px",
    borderRadius: "5px"
  }
};
