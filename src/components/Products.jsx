import Data from "./Data";
import Header from "./Header";


export default function Products(){
  const storeItem = Data()
    return(
        <>
        <Header />
        <div className="main">

           {storeItem.map((product) => (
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