import { Link } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Navbar() {
  const { xp, streak } = useContext(AppContext);

  return (
    <nav className="navbar">
      <Link to="/">LinguaPro 🌍</Link>
      <div>
        <Link to="/stats">Stats</Link>
        <Link to="/login">Login</Link>
      </div>
      <div>XP: {xp} 🔥 {streak}</div>
    </nav>
  );
}

export default Navbar;