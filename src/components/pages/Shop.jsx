import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom'
import './Shop.css'

function Shop(props) {

  const [product, setProduct] = useState([])

  useEffect(() => {

    fetch('https://fakestoreapi.com/products/')
      .then(res => res.json())
      .then(data => { setProduct(data) })

  }, [])

  console.log(product);


  return (
    <>

      <div id="carouselExampleSlidesOnly" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="/images/product-banner.jpg" className="d-block w-100" alt="..." />
          </div>
        </div>
      </div>

      <div className="conatiner p-5">

        <div className="product-heading p-5 text-center">
          <h2><b><u>OUR FEATURED PRODUCT:</u></b></h2>
        </div>

        <div className="show-product row flex-cloumn flex-md-row justify-content-center align-item-center ">

          {
            product.map((item) => (

              <div className="col-md-3" key={item.id}>
                <div className="card m-3" style={{ width: '16rem' }}>
                  <img src={item.image} className="card-img-top product-img" alt="Card" />
                  <div className="card-body">
                    <h5 className="card-title product-title">{item.title}</h5>
                    <p className="card-text">{item.category}</p>
                    <p className="card-text"><b><span>RS.</span>{item.price}</b></p>
                    <a href="#" className="btn btn-warning" onClick={()=>props.setCount (props.count+1)}>Add to Cart</a>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </div>



    </>


  )
}

export default Shop