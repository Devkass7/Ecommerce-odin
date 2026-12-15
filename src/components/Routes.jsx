import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useState, useContext } from "react";
import Home from "./Pages/Home";
import Products from "./Pages/Products";

import { CartProvider } from "./CartContext";

// function useCart() {
//   const [cartNumber, setCartNumber] = useState(0);

//   function clickHandler() {
//     setCartNumber((prev) => prev + 1);
//   }

//   return {cartNumber, clickHandler}
// }

function AppRouter() {
  const routes = createBrowserRouter([
    { path: "/", element: <Home /> },
    { path: "/products", element: <Products /> },
  ]);

  return (
    <CartProvider>
      <RouterProvider router={routes} />
    </CartProvider>
  );
}

export default AppRouter;
