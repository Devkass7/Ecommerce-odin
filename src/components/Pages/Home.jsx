import { useState, useContext } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Link } from "react-router-dom";
import Header from "../Header";
import Data from "../Data";
import Loader from "../Loader";
import { CartContext } from "../CartContext";
import "../styles/App.css"



export default function Home() {
  const storeItem = Data();
  const { clickHandler } = useContext(CartContext);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      containScroll: "trimSnaps",
      dragFree: true,
      skipSnaps: false,
      duration: 30,
    },
    [],
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  return (
    <>
      <Header />
      <div className="featured">
        <h1>Featured Products</h1>
      </div>
      {storeItem < 1 ? (
        <Loader />
      ) : (
        <div className="carousel-wrapper">
          <div className="embla" ref={emblaRef}>
            <div className="embla__container">
              {storeItem.map((product) => (
                <div key={product.id} className="embla__slide">
                  <div className="product-card">
                    <img src={product.image} alt={product.title} />
                    <h3>{product.title}</h3>
                    <p className="price">GH₵ {product.price}</p>
                    <button className="add-to-cart" onClick={clickHandler}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-dots">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === selectedIndex ? "active" : ""}`}
                onClick={() => emblaApi?.scrollTo(index)}
              />
            ))}
          </div>

          <div className="carousel-arrows">
            <button
              className="arrow arrow-prev"
              onClick={() => emblaApi?.scrollPrev()}
            >
              ‹
            </button>
            <button
              className="arrow arrow-next"
              onClick={() => emblaApi?.scrollNext()}
            >
              ›
            </button>
          </div>
        </div>
      )}

      <div className="cta">
        <h2>Visit Our Products Page for Amazing deals and Offers</h2>
        <Link to="/products" className="allproducts">
          ALL STORE PRODUCTS
        </Link>
      </div>
    </>
  );
}
