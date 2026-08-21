import React from 'react'
import "./Cart.css";
import { Navigate } from 'react-router-dom';

const Cart = () => {

  const user = JSON.parse(localStorage.getItem("user"))

  if(!user){
    return <Navigate to="/shop"/>
  }


 return (
  <section className="checkout-page">

    <div className="checkout-header">
      <h1>Checkout</h1>
      <p>Complete your order securely.</p>
    </div>


    <div className="checkout-container">


      {/* Left Side */}

      <div className="checkout-form">


        <div className="checkout-card">

          <h2>Contact Information</h2>

          <input type="text" placeholder="Full Name" />

          <input type="email" placeholder="Email Address" />

          <input type="text" placeholder="Phone Number" />


        </div>



        <div className="checkout-card">

          <h2>Shipping Address</h2>


          <div className="two-input">

            <input 
              type="text" 
              placeholder="Province"
            />


            <input 
              type="text" 
              placeholder="City"
            />

          </div>


          <input 
            type="text" 
            placeholder="Address"
          />


          <textarea
            rows="4"
            placeholder="Additional Notes (Optional)"
          ></textarea>


        </div>



        <div className="checkout-card">


          <h2>Payment Method</h2>


          <label className="payment-box">

            <input 
              type="radio" 
              checked 
              readOnly
            />


            <span>
              Cash On Delivery
            </span>


          </label>


          <button className="place-order-btn">
            Complete Order
          </button>


        </div>


      </div>




      {/* Right Side Order Summary */}


      <div className="order-summary">


        <div className="summary-card">


          <h2>
            Order Summary
          </h2>



          <div className="product-box">


            <img
              src="https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png"
              alt="product"
            />


            <div>

              <h4>
                Regular Fit Styling Suit
              </h4>


              <p>
                Qty : 1
              </p>


            </div>


            <h3>
              Rs 5,994
            </h3>


          </div>




          <div className="price-row">

            <span>
              Subtotal
            </span>

            <span>
              Rs 5,994
            </span>

          </div>




          <div className="price-row">

            <span>
              Shipping
            </span>

            <span>
              Rs 300
            </span>

          </div>





          <div className="price-row total">


            <span>
              Total
            </span>


            <span>
              Rs 6,243
            </span>


          </div>



        </div>


      </div>


    </div>


  </section>
);
}

export default Cart