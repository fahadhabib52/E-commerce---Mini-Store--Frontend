import React from 'react'
import './Footer.css'

const Footer = (props) => {
  return (
    <>
      <footer className="footer">

        {/* Social Section */}
        <section className="footer-social">
          <div className="social-left">
            <span>Follow us on social media</span>
          </div>

          <div className="social-right">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-linkedin"></i></a>
          </div>
        </section>

        {/* Links Section */}
        <section className="footer-links">
          <div className="container">
            <div className="row">

              {/* Brand */}
              <div className="footer-col">
                <h6 className="footer-title">{props.title}</h6>
                <p>Premium clothing for modern lifestyle. Shop office shirts,
                  t-shirts, and denim jeans with style and comfort.
                </p>
              </div>

              {/* Products */}
              <div className="footer-col">
                <h6 className="footer-title">Products</h6>
                <p><a href="#">Office Shirts</a></p>
                <p><a href="#">T-Shirts</a></p>
                <p><a href="#">Denim Jeans</a></p>
                <p><a href="#">New Arrivals</a></p>
              </div>

              {/* Useful Links */}
              <div className="footer-col">
                <h6 className="footer-title">Quick Links</h6>
                <p><a href="#">My Account</a></p>
                <p><a href="#">Orders</a></p>
                <p><a href="#">Wishlist</a></p>
                <p><a href="#">Help Center</a></p>
              </div>

              {/* Contact */}
              <div className="footer-col">
                <h6 className="footer-title">Contact</h6>
                <p><i className="fas fa-home"></i> Karachi, Pakistan</p>
                <p><i className="fas fa-envelope"></i> EcomerceMiniStore@gmail.com</p>
                <p><i className="fas fa-phone"></i> +92 300 1234567</p>
              </div>

            </div>
          </div>
        </section>

        {/* Copyright */}
        <div className="footer-bottom">
          © {new Date().getFullYear()} Mini Store | All Rights Reserved
        </div>

      </footer>

    </>
  )
}

export default Footer