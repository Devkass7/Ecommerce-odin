import { useState, useEffect } from "react";
import Header from "./Header";
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';



function Loader(){
  return <div className="loader"></div>
}

export default function Home() {
  const [storeData, setStoreData] = useState([]);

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
  <Header />
      <div className="main">
      {storeData.length > 0 ? (
        <div className="item">
          {storeData.map((item) => {
            return (
              <div className="items" key={item.image}>
                <div className="img-container">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="des">
                  <p>{item.title}</p>
                  <p>
                    <span>Price: GH₵{item.price}</span>
                  </p>
                  <button>Add to Cart</button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
       <Loader />
      )}
    </div>
    </>
    
  );
}
