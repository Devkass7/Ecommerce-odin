import { useEffect,useState } from "react";



export default function Data(){
     const [storeData, setStoreData] = useState([]);

    function Loader(){
        return <div className="loader"></div>
    }

async function getData() {
    try {
      const req = await fetch("https://fakestoreapi.com/products");
      const res = await req.json();
      setStoreData(res);
    } catch (error) {
      console.error("Error Fetching Store data.", error);
    } 
  }

  useEffect(() => {
    getData();
  }, []);



  return (
    <>
    
    <div className="featured">
      <h1>Featured Products</h1>
    </div>
        <div className="embla__container">
          {storeData.length < 1? <Loader /> : storeData.map((product) => (
            <div key={product.id} className="embla__slide">
              <div className="product-card">
                <img src={product.image} alt={product.title} />
                <h3>{product.title}</h3>
                <p className="price">GH₵ {product.price}</p>
                <button className="add-to-cart">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
    </>
  )
     



}