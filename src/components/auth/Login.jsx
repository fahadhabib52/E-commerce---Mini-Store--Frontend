// Login.jsx
import React, { useState } from "react";
import "./Login.css";
import { Link, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); 
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"))

  if(user){
    return <Navigate to="/shop"/>
  }
  const loginUser = async (e) => {

    e.preventDefault()

    const user = {
      email,
      password
    };

    try {

    const response = await axios.post("http://localhost:4000/login", user);
    localStorage.setItem(
      "user", JSON.stringify(response.data.user)
    )

    const token = response.data.token
    localStorage.setItem("token" ,token)

      alert(response.data.message);
      setEmail("");
      setPassword("");     

      <Navigate to ="/shop"/>;
      window.location.reload()
      
    } catch (error) {
      alert(error.response.data.message)
      console.log(error);
      
      
    }


  }



  return (

    <section className="login-page">

      {/* LEFT SIDE IMAGE */}

      <div className="login-left">

        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1400&auto=format&fit=crop"
          alt=""
        />

        <div className="overlay"></div>

        <div className="left-content">

          <h1>Modern Login Page</h1>

          <p>
            Secure, Fast & Beautiful React Authentication Design
          </p>

        </div>

      </div>

      {/* RIGHT SIDE FORM */}

      <div className="login-right">

        <div className="login-box">

          <h1>Welcome Back</h1>

          <p>
            Login to access your account and continue your journey with us.
          </p>

          <form onSubmit={loginUser}>

            <input type="email" placeholder="Enter Your Email" required value={email} onChange={(e) => setEmail(e.target.value)}/>

            <input type="password" placeholder="Enter Password" required value={password} onChange={(e) => setPassword(e.target.value)}/>

            <button type="submit">Login</button>

          </form>

          <div className="register-text">
            Don't have an account?
            <Link to="/register"> Register</Link>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Login;
