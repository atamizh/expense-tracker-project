import { Link, useNavigate } from "react-router-dom";
import { LogOut, Wallet } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand"><span className="brand-icon"><Wallet size={20} /></span> PocketTrack</Link>
      <div className="nav-right">
        {user && <span className="welcome">Hi, {user.displayName || user.email}</span>}
        {user && <button className="button button-ghost button-small" onClick={handleLogout}><LogOut size={16} /> Logout</button>}
      </div>
    </header>
  );
}
