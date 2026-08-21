import React from "react";
import "./Register.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios, { Axios } from "axios";
// import { Alert } from "bootstrap";

const Register = () => {
  const navigate = useNavigate();

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async (e) => {

    e.preventDefault()

    const user = {
      fullname,
      email,
      password
    };

    try {

    const response = await axios.post("http://localhost:4000/register", 
      user);

      alert("Registration Has Been Successfully!");
      setFullname("");
      setEmail("");
      setPassword("");     

      navigate("/login");
      
    } catch (error) {
      alert("Registration Failed!")
      console.log(error);
      
      
    }


  }


  return (
    <div className="auth-container">

      {/* LEFT IMAGE SIDE (same as login style) */}
      <div className="auth-left">
        <div className="overlay">
          <h1>Welcome Back!</h1>
          <p>Create your account and start using our platform with full access.</p>
        </div>
      </div>

      {/* RIGHT FORM SIDE */}
      <div className="auth-right">
        <div className="auth-box">
          <h2>Register</h2>

          <form onSubmit={registerUser}>
            <input type="text" placeholder="Full Name" value={fullname} onChange={(e) => setFullname(e.target.value)} required />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            {/* <input type="password" placeholder="Confirm Password" /> */}

            <button type="submit">Create Account</button>
          </form>

          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>

    </div>
  );
};

export default Register;