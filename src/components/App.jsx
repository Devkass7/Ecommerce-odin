import { RouterProvider } from "react-router-dom";
import routes from "./Routes";



export default function App(){

    return(
       <RouterProvider router={routes} />
    )
}


.embla {
  overflow: hidden;
}

.embla__container {
  display: flex;
}

.embla__slide {
  flex: 0 0 auto;
  min-width: 0;
  width: 33.33%;  /* 3 per view on desktop */
  padding: 0.5rem;
}

.product-card {
  text-align: center;
}

.product-card img {
  width: 100%;
  height: 200px;
  object-fit: contain;
}