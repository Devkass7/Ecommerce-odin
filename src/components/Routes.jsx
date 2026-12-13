import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useState } from "react";
import Home from "./Home";
import Products from "./Products";


function useCart() {
  const [cartNumber, setCartNumber] = useState(0);

  function clickHandler() {
    setCartNumber((prev) => prev + 1);
  }

  return {cartNumber, clickHandler}
}

function AppRouter(){
  const {cartNumber, clickHandler} = useCart()

const routes = createBrowserRouter([
  { path: "/", element: <Home cart = {cartNumber} click ={clickHandler}/> },
  { path: "/products", element: <Products /> },
]);

return <RouterProvider router={routes}/>
}

export default AppRouter;
