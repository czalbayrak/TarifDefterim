import { NavLink } from "react-router-dom";
import { useApp } from "../AppContext";

function Navbar() {
  const { favourites } = useApp();

  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        Tarif<span>Defterim</span>
      </NavLink>
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/favourites">
          Favourites <span className="badge">{favourites.length}</span>
        </NavLink>
        <NavLink to="/add">Add Recipe</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;