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
    <div className="embla">
      <div className="embla__container" ref={emblaRef}>
        {storeData.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
    
  );
}
