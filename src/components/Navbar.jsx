import React, { useState, useRef, useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const { loginWithRedirect, logout, isAuthenticated, user } = useAuth0();
  const [open, setOpen] = useState(false);
  const ref = useRef();
  const location = useLocation();

  // 🔥 close dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="navbar">
      <div className="nav-inner">
    
        <div className="logo">🍽 Foodify</div>

      
        <div className="links">
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Home
          </Link>

          <Link
            to="/food"
            className={location.pathname === "/food" ? "active" : ""}
          >
            Food
          </Link>

          <Link
            to="/cart"
            className={location.pathname === "/cart" ? "active" : ""}
          >
            Cart
          </Link>


          {isAuthenticated && (
            <Link
              to="/orders"
              className={location.pathname === "/orders" ? "active" : ""}
            >
              My - Orders
            </Link>
          )}
        </div>

        <div className="right">
          {!isAuthenticated ? (
            <button className="login-btn" onClick={loginWithRedirect}>
              Login
            </button>
          ) : (
            <div className="profile" ref={ref}>
              <img
                src={user?.picture}
                alt="user"
                onClick={() => setOpen(!open)}
              />

              {open && (
                <div className="dropdown">
                  <p className="username">{user?.name}</p>

                  <Link to="/orders" onClick={() => setOpen(false)}>
                    My Orders
                  </Link>

                  <button
                    onClick={() =>
                      logout({
                        logoutParams: {
                          returnTo: window.location.origin,
                        },
                      })
                    }
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
