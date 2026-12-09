import { useState, useEffect } from "react";
import Header from "./Header";
import useEmblaCarousel from 'embla-carousel-react';



function Loader(){
  return <div className="loader"></div>
}

export default function Home() {
  const [storeData, setStoreData] = useState([]);
  const [emblaRef] = useEmblaCarousel({ loop: true });

  async function getData() {
    try {
      const req = await fetch("https://fakestoreapi.com/products");
      const res = await req.json();
      setStoreData(res);
    } catch (error) {
      console.error("Error Fetching Store data.");
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return (  
  <>
   <Header/>
   <div className="featured">
    <h1>Featured Products</h1>
   </div>
  <div className="embla" ref={emblaRef}>
      <div className="embla__container">
      {storeData.map((product) => (
        <div key={product.id} className="product-card embla__slide">
          <img src={product.image} alt={product.title} />
          <h3>{product.title}</h3>
          <p>Price: GH₵ {product.price}</p>
          <button>Add to Cart</button>
        </div>
      ))}
    </div>
  </div>
  <div className="cto-btn">
    <h2>Visit Our Product Page for exciting deals and offers</h2>

    <button>Products Page</button>
  </div>
  </>
 
);

}
