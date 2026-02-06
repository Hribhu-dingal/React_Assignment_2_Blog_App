import { createBrowserRouter } from "react-router-dom"
import Wrapper from "../components/Wrapper"
import Home from "../pages/Home"
import BlogDetails from "../pages/BlogDetails"
import Author from "../pages/Author"
import NotFound from "../pages/NotFound"

const Routes = createBrowserRouter([
    {
        path: '/',
        element:<Wrapper/>,
        children: [
            {
                path: "",
                element: <Home/>
            },
            {
                path: "/blog/:id",
                element: <BlogDetails/>
            },
            {
                path: "/author/:authorId",
                element: <Author/>
            }
        ]
    },
    {
        path: "*",
        element: <NotFound/>
    }
])

export default Routes