import { useEffect, useState } from "react";
export function Flipkart(){
    const[product,setproduct] = useState({title:null,price:0,image:null,rating:{rate:0, ratings:0, reviews:0},offers:[]});

    function LoadData () {
        var http = new XMLHttpRequest();
        http.open("get","product.json",true);
        http.send();
        http.onreadystatechange = function() {
            if(http.readyState === 4 ) {setproduct(JSON.parse(http.responseText));

            }
        }
    }

    useEffect(() => {
        LoadData();

    },[])

    return(
        <div className="container-fluid">
            <div className="mt-4">
                <div className="row g-3">
  <div className="col-12 col-md-3 text-center">
    <img
      src={product.image}
      className="img-fluid"
      alt={product.title}
      style={{ maxHeight: "300px", objectFit: "contain" }}
    />
  </div>

  <div className="col-12 col-md-9">
    <div className="fs-5 fw-bold">{product.title}</div>

    <div className="mt-2">
      <span className="badge bg-success rounded">
        {product.rating.rate}
        <span className="bi bi-star-fill ms-1"></span>
      </span>

      <span className="mx-2 text-secondary fw-bold">
        {product.price.toLocaleString('en-IN')} rating &
        {product.rating.reviews.toLocaleString('en-IN')} reviews
      </span>
    </div>

    <div className="mt-3 fs-2 fw-bold">
      {product.price.toLocaleString('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      })}
    </div>

    <div className="mt-3">
      <h5>Available Offers</h5>
      <ul className="list-unstyled">
        {product.offers.map((offer, index) => (
          <li key={index} className="my-2">
            <i className="bi bi-tag-fill text-success me-2"></i>
            <span className="text-secondary">{offer}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
</div>

            </div>

        </div>
    )
}