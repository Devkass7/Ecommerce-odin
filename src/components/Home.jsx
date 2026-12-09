import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Header from './Header'
import Data from "./Data";


import "../styles/App.css";



export default function Home() {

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
    [
     
    ]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi, onSelect]);



  return (
    <>
    <Header/>
    <div className="featured">
      <h1>Featured Products</h1>
    </div>
     <div className="carousel-wrapper">
      <div className="embla" ref={emblaRef}>
        <div className="embla__container">
          {<Data />}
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


    <div className="cta">
        <h2>Visit Our Products Page for Amazing deals and Offers</h2>
        <button className="allproducts">ALL  STORE PRODUCTS</button>
    </div>
    </>
   
  );
}