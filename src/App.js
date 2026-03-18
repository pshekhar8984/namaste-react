import React, { lazy, Suspense } from "react"
import ReactDOM from "react-dom/client"
import Header from "./components/Header"
import Body from "./components/Body"
import { createBrowserRouter, RouterProvider,Outlet } from "react-router"
import About from "./components/About"
import Contact from "./components/Contact"
import Error from "./components/Error"
import Cart from "./components/Cart"
import RestaurantMenu from "./components/RestaurantMenu"
 

const Grocery = lazy(() => import("./components/Grocery"))

const AppComponent = () => {
    return (<div>
       <Header/>
       <Outlet/> 
    </div>)
}

const appRouter = createBrowserRouter([
    {
        path: "/",
        element: <AppComponent/>,
        children:[
            {
              path:"/",
              element: <Body/>
            },
    {
        path: "/about",
        element: <About/>
    },
    {
        path: "/grocery",
        element: 
        <Suspense 
        fallback={<h1>Loading</h1>}>
            <Grocery/>
        </Suspense>,
    },
    {
        path: "/contact",
        element: <Contact/>,
    },
    {
        path: "/cart",
        element: <Cart/>,
    },
    {
        path: "/restaurants/:resId",
        element: <RestaurantMenu/>,
    }
        ],
        errorElement: <Error/>
    },
])

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(<RouterProvider router={appRouter} />)