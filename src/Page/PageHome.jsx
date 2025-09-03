import React from "react";
import Carousel from 'react-bootstrap/Carousel';
import ExampleCarouselImage from './ReactJSLogo.png';
import ReactNative from './react-native.png';
import { useNavigate } from "react-router";

export default function PageHome() {
  const navigate=useNavigate()
    return (
        <>
            <div>
                <h1>Welcome to Credo Systemz</h1>
                <div id="carouselExample" className="carousel slide">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={ExampleCarouselImage} className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={ReactNative} className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={ExampleCarouselImage} className="d-block w-100" alt="..."/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>


<br/><br/>

<div style={{display:"grid", gridTemplateColumns:"auto auto auto auto", gap:"10px"}}>


      <div className="card" style={{width: "18rem"}}>
  <img src={ExampleCarouselImage} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Card title</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>



  <div className="card" style={{width: "18rem"}}>
  <img src={ReactNative} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Card title</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>


<div className="card" style={{width: "18rem"}}>
  <img src={ExampleCarouselImage} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Card title</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>



<div className="card" style={{width: "18rem"}}>
  <img src={ReactNative} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Card title</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>



<div className="card" style={{width: "18rem"}}>
  <img src={ExampleCarouselImage} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Card title</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>



<div className="card" style={{width: "18rem"}}>
  <img src={ExampleCarouselImage} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Card title</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>



<div className="card" style={{width: "18rem"}}>
  <img src={ExampleCarouselImage} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Card title</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>



<div className="card" style={{width: "18rem"}}>
  <img src={ExampleCarouselImage} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Card title</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>



<div className="card" style={{width: "18rem"}}>
  <img src={ExampleCarouselImage} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Card title</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>



<div className="card" style={{width: "18rem"}}>
  <img src={ExampleCarouselImage} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Card title</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>



<div className="card" style={{width: "18rem"}}>
  <img src={ExampleCarouselImage} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">Card title</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>




 

</div>

<div>
  <button onClick={()=>navigate("/form")}>Go to Form Page</button>
  <button onClick={()=>navigate("/products")}>Go to Products Page</button>
</div>
            </div>
        </>
    )
}