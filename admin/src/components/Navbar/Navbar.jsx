import React, { useContext } from "react";
import "./Navbar.css";
import { assets, url as apiBase } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
import { toast } from "react-toastify";
import {useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate=useNavigate();
  const {token, admin, setAdmin, setToken, settings } = useContext(StoreContext);
  const logout=()=>{
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    setToken("");
    setAdmin(false);
    toast.success("Logout Successfully")
    navigate("/");
  }
  const logoSrc = settings?.logoImage ? `${apiBase}/images/${settings.logoImage}` : assets.logo;

  return (
    <div className="navbar">
      <img
        className="logo"
        src={logoSrc}
        alt=""
        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = assets.logo; }}
      />
      {token && admin ? (
        <p className="login-conditon" onClick={logout}>Logout</p>
      ) : (
        <p className="login-conditon" onClick={()=>navigate("/")}>Login</p>
      )}
      <img className="profile" src={assets.profile_image} alt="" />
    </div>
  );
};

export default Navbar;
