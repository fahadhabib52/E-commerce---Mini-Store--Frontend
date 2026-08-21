import { Link, Navigate } from 'react-router-dom'
import React, { useState } from 'react'
import './Header.css'

const Header = (props) => {

  

  const user = JSON.parse(localStorage.getItem("user"))

  const logoutUser = ()=> {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    alert("Logout Sucessfully");
    <Navigate to="/login"/>
    window.location.reload()
  }

  return (
    <>
      {/* Topbar */}
      <div className="topbar py-2 px-3 d-flex justify-content-between align-items-center">
        <div className="left">
          <span className="me-3">
            <i className="fas fa-envelope"></i> EcomerceMiniStore@gmail.com
          </span>
          <span>
            <i className="fas fa-phone"></i> +91 9876543210
          </span>
        </div>

        <div className="right">
          <i className="fab fs-4 fa-facebook-f me-3 icon"></i>
          <i className="fab fs-4 fa-whatsapp me-3 icon"></i>
          <i className="fab fs-4 fa-instagram icon"></i>
        </div>
      </div>

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg custom-navbar px-3">
        <Link className="navbar-brand text-white fw-bold" to="">
          {props.title}
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className="nav-link active" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="shop">Product</Link>

            </li>
            {/* <li className="nav-item">
             <Link className="nav-link" to="about">UseState</Link>
            </li>

            <li className="nav-item">
             <Link className="nav-link" to="effect">UseEffect</Link>
            </li> */}

            <li className="nav-item">
              <Link className="nav-link" to="contact">Contact Us</Link>

            </li>


          </ul>

          {/* Right Icons */}
          <div className="d-flex align-items-center">

            <Link to="cart" className="position-relative">
              <i className="fas fa-shopping-cart text-white mx-2"></i>
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"> {props.count} </span>
            </Link>
            {
              user ? (
                <div
                  className="dropdown btn btn-warning dropdown-toggle"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >

                  <span className="me-2 fw-semibold text-dark">
                    Hello! {user.fullname}
                  </span>

                  <ul className="dropdown-menu dropdown-menu-end">
                    <li>
                      <button
                        className="dropdown-item text-info"
                        onClick={logoutUser}
                      >
                        Logout
                      </button>
                    </li>
                  </ul>

                </div>
              ) : (
                <Link to="login">
                  <i className="fas fa-user text-white mx-2"></i>
                </Link>
              )
            }

          </div>
        </div>
      </nav>
    </>
  )
}

export default Header
