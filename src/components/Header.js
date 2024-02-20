import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import "./Header.css";
import logoImagePath from './StoreLogo.png'; 
//import logoImage2 from './Canelo.png';
const Header = () => {
  const [activeTab, setActiveTab] = useState("Home");
  const [search, setSearch] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const { currentUser: user } = useSelector((state) => ({ ...state.user }));
  const dispatch = useDispatch();

 

  useEffect(() => {
     if (location.pathname === "/about") {
      setActiveTab("About");
    } else if (location.pathname === "/login") {
      setActiveTab("Signin");
    }
  }, [location]);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/search?name=${search}`);
    setSearch("");
  };

  return (
    <div className="header">
      <Link to="/">
          <img
          id="header-img"
          src={logoImagePath}
          alt="Logo"
        
          loading="lazy" // Lazy load the image 
        />
      </Link>
      <div className="header-right">
        <Link to="/about">
          <p
            className={`${activeTab === "About" ? "active" : ""}`}
            onClick={() => setActiveTab("About")}
          >
            About
          </p>
        </Link>

       
          <Link to="/login">
            <p
              className={`${activeTab === "Signin" ? "active" : ""}`}
              onClick={() => setActiveTab("Signin")}
            >
              Login
            </p>
          </Link>
      </div>
    </div>
  );
};

export default Header;

