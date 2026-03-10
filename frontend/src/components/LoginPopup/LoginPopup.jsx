import React, { useContext, useState } from "react";
import "./LoginPopup.css";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";
import { toast } from "react-toastify";
import GoogleAuth from "../GoogleAuth/GoogleAuth";

const LoginPopup = ({ setShowLogin }) => {
  const {url, setToken } = useContext(StoreContext);
  const [currentState, setCurrentState] = useState("Login");
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  const onLogin = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      let newUrl = url;
      newUrl += currentState === "Login" ? "/api/user/login" : "/api/user/register";
      const response = await axios.post(newUrl, data, {
        headers: { 'Content-Type': 'application/json' }
      });
      if (response.data?.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        toast.success(currentState === "Login" ? "Login Successfully" : "Account created successfully");
        setShowLogin(false);
      } else {
        toast.error(response.data?.message || "Invalid credentials");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Unable to reach server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="login-popup">
      <form onSubmit={onLogin} className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currentState}</h2>
          <img
            onClick={() => setShowLogin(false)}
            src={assets.cross_icon}
            alt=""
          />
        </div>
        <div className="login-popup-inputs">
          {currentState === "Login" ? (
            <></>
          ) : (
            <input
              name="name"
              onChange={onChangeHandler}
              value={data.name}
              type="text"
              placeholder="Your name"
              required
            />
          )}
          <input
            name="email"
            onChange={onChangeHandler}
            value={data.email}
            type="email"
            placeholder="Your email"
            required
          />
          <input
            name="password"
            onChange={onChangeHandler}
            value={data.password}
            type="password"
            placeholder="Your password"
            required
          />
        </div>
        <button type="submit" disabled={submitting}>
          {submitting ? (currentState === "Sign Up" ? "Creating..." : "Logging in...") : (currentState === "Sign Up" ? "Create Account" : "Login")}
        </button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, i agree to the terms of use & privacy policy.</p>
        </div>
        <div style={{ margin: '8px 0', textAlign: 'center', color: '#888' }}>────────── OR ──────────</div>
        <GoogleAuth
          mode={currentState === "Sign Up" ? "signup" : "login"}
          onSuccess={(data) => {
          if (data && data.success) {
            setToken(data.token);
            localStorage.setItem("token", data.token);
            toast.success(currentState === "Sign Up" ? "Signed up with Google" : "Logged in with Google");
            setShowLogin(false);
          } else {
            toast.error(data?.message || "Google login failed");
          }
        }}
        />
        {currentState === "Login" ? (
          
          <p>
            Create a new account?{" "}
            <span onClick={() => setCurrentState("Sign Up")}>Click here</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setCurrentState("Login")}>Login here</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;
