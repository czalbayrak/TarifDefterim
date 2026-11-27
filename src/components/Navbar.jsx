import { NavLink } from "react-router-dom";

function Navbar(){
    return (
        <nav className="navbar">
            <NavLink to="/" className="logo">
            Tarif <span>Defterim</span>
            </NavLink>
            <div className="nav-links">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/favourites">Favourites</NavLink>
            <NavLink to="/add">Add Recipe</NavLink>
            </div>
        </nav>
    );
}

export default Navbar;