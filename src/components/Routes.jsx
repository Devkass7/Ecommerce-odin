import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useState, useContext} from "react";
import Home from "./Home";
import Products from "./Products";


import {clickHandler, CartContext, CartREcord} from "./CartContext"

// function useCart() {
//   const [cartNumber, setCartNumber] = useState(0);

//   function clickHandler() {
//     setCartNumber((prev) => prev + 1);
//   }

//   return {cartNumber, clickHandler}
// }

function AppRouter(){
  const {cartNumber, clickHandler} = useContext(CartContext)

const routes = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/products", element: <Products /> },
]);

return(
  <CartContext.Provider value={{CartREcord, clickHandler}}>
     <RouterProvider router={routes}/>
  </CartContext.Provider>
)
}

export default AppRouter;
