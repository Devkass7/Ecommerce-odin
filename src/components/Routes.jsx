import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Pages/Home";
import Products from "./Pages/Products";

import { CartProvider } from "./CartContext";
import Cart from "./Pages/Cart";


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
