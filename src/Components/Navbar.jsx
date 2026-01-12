import { NavLink, Outlet } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
    return (
        <>
            <nav className="navbar">
                <h2 className="logo">MyApp</h2>

                <div className="nav-links">
                    <NavLink to="/about" className="nav-link">
                        About
                    </NavLink>
                    <NavLink to="/login" className="nav-link">
                        Login
                    </NavLink>
                    <NavLink to="/register" className="nav-link">
                        Register
                    </NavLink>
                    <NavLink to="/dashboard" className="nav-link">
                        Dashboard
                    </NavLink>
                </div>
            </nav>

            <Outlet />
        </>
    );
};

export default Navbar;
