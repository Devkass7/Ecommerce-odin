import { createBrowserRouter } from "react-router-dom";
import Home from "./Home";
import Products from "./Products"

const routes = createBrowserRouter([
    {path:"/", element:<Home />},
    {path:"/products", element:<Products />}
])


export default routes;