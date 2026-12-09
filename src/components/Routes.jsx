import { createBrowserRouter } from "react-router-dom";
import Home from "./Home";
import Products form "./Products"

const routes = createBrowserRouter([
    {path:"/", element:<Home />},
    {path:"/products",element:<Products />}
])


export default routes;