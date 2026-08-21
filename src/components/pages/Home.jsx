import React from 'react'
import './Home.css'
import '../Product.css'


const products = [
  {
    id: 1,
    title: "Product 1",
    price: "$20",
    image: "https://www.gulahmedshop.com/cdn/shop/files/Men-Suits-Color-Blue-Blended-Regular-Fit-SK-EMB26-012-Half-Front_1200x.jpg?v=1785152802"
  },
  {
    id: 2,
    title: "Product 2",
    price: "$25",
    image: "https://www.gulahmedshop.com/cdn/shop/files/Embroidered-Chiffon-Dupatta-Embroidered-Lawn-Shirt-Dyed-Trouser-Gulahmed-KD-62006-Front_1200x.jpg?v=1774866076"
  },
  {
    id: 3,
    title: "Product 3",
    price: "$30",
    image: "https://www.gulahmedshop.com/cdn/shop/files/Men-Suits-Color-Peach-Blended-RegularFit-SK-BSC26-065-Half-Front_1200x.jpg?v=1778066669"
  },
  {
    id: 4,
    title: "Product 4",
    price: "$35",
    image: "https://www.gulahmedshop.com/cdn/shop/files/Printed-Lawn-Shirt-Printed-Trouser-Gulahmed-TLP-62019-Side.jpg?v=1784288246"
  }
]

function Home(props) {
  return (
    <>
      <div id="carouselExampleControls" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img src="/images/banner 1.jpg" class="d-block w-100" alt="..." />
          </div>
          <div class="carousel-item">
            <img src="/images/banner 2.jpg  " class="d-block w-100" alt="..." />
          </div>
          <div class="carousel-item">
            <img src="/images/banner 3.jpg" class="d-block w-100" alt="..." />
          </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>


      {/* <Product /> */}

      <section className="product-section">
        <h2><b><i><u>Our Products</u></i></b></h2>

        <div className="product-grid">
          {products.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="product-info">
                <h3 className="product-title">{item.title}</h3>
                <p className="product-price">{item.price}</p>
                 <a href="#" className="btn btn-warning" onClick={()=>props.setCount (props.count+1)}>Add to Cart</a>
              </div>
            </div>
          ))}
        </div>
      </section>


    </>

  )
}

export default Home