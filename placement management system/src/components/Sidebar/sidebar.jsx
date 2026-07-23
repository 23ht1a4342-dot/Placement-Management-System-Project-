import { useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <h2>Sidebar</h2>
      <ul>
        <li onClick={() => handleNavigate("/dashboard")}>Dashboard</li>
        <li onClick={() => handleNavigate("/students")}>Students</li>
        <li onClick={() => handleNavigate("/companies")}>Companies</li>
        <li onClick={() => handleNavigate("/register")}>Register</li>
        <li onClick={() => handleNavigate("/login")}>Login</li>
        <li onClick={handleLogout} className="logout-item">
          Logout
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;