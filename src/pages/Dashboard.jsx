import { Outlet, Link } from "react-router-dom";
import "./Dashboard.css"
export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <h1 >Dashboard</h1>
      <nav>
        <Link to="profile">Profile</Link> |{" "}
        <Link to="settings">Settings</Link>
      </nav>

      {/* This is where Profile or Settings will render */}
      <Outlet />
    </div>
  );
}
