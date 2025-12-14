import { NavLink } from "react-router-dom";
import '../App.css';



function Navbar() {
    return <nav className="navbar navbar-expand-sm navbar-dark bg-warning">
        <div className="navbar-brand">
            <h4>COIN MARKET</h4>
        </div>
        <button
        className="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
        >
            <span className="navbar-toggler-icon"></span>
        </button>
        <div
        className="collapse navbar-collapse mr-auto"
        id="navbarNav"
        style={{ float: "left" }}
        >
            <ul className="navbar-nav ml-auto" style={{ color: "#ffffff" }}>
                <li className="nav-item">
                <NavLink to={"/"} className="nav-link">
                    <b>HOME</b>
                </NavLink>
                </li>
                <li className="nav-item">
                <NavLink to={"/posts"} className="nav-link">
                    <b>POSTS</b>
                </NavLink>
                </li>
                <li className="nav-item">
                <NavLink to={"/createposts"} className="nav-link">
                    <b>CREATE</b>
                </NavLink>
                </li>
                <li className="nav-item">
                <NavLink to={"/signup"} className="nav-link">
                    <b>SIGNUP</b> 
                </NavLink>
                </li>
                <li className="nav-item">
                <NavLink to={"/login"} className="nav-link">
                    <b>LOGIN</b>
                </NavLink>
                </li>
                <li className="nav-item">
                <NavLink to={""} className="nav-link">
                    <b>LOGOUT</b>
                </NavLink>
                </li>
                <li className="nav-item">
                <NavLink to={""} className="nav-link">
                    <b>SAVED</b>
                </NavLink>
                </li>
                <li className="nav-item">
                <NavLink to={""} className="nav-link">
                    <b>PROFILE</b>
                </NavLink>
                </li>
            </ul>
        </div>
    </nav>
}

export default Navbar;