import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/Authcontext";
import "../App.css";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();           // clears context & localStorage
    navigate("/");      // redirect to home
  };

  return (
    <nav className="navbar navbar-expand-sm navbar-dark bg-warning">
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

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ml-auto" style={{ color: "#ffffff" }}>
          <li className="nav-item">
            <NavLink to={"/"} className="nav-link">
              <b>HOME</b>
            </NavLink>
          </li>

          {/* Protected links: only visible if logged in */}
          {user && (
            <>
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
                <NavLink to={"/profile"} className="nav-link">
                  <b>PROFILE</b>
                </NavLink>
              </li>
            </>
          )}

          {/* Login / Signup visible only when logged out */}
          {!user && (
            <>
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
            </>
          )}

          {/* Logout visible only when logged in */}
          {user && (
            <li className="nav-item">
              <span
                className="nav-link"
                style={{ cursor: "pointer", padding: 8 }}
                onClick={handleLogout}
              >
                <b>LOGOUT</b>
              </span>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
