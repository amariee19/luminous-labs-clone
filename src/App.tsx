import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router"
import RootLayout from "./layout/RootLayout"
import Home from "./pages/Home"
import Blog from "./pages/Blog"
import Commercial from "./pages/Commercial"
import Popup from "./pages/Popup"
import Shop from "./pages/Shop"
import Technology from "./pages/Technology"
import Company from "./pages/Company"

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements (
      <Route path="/" element = {<RootLayout />} >
        <Route index element = {<Home/>} />
        <Route path='/blog' element = {<Blog />} />
        <Route path='/company' element = {<Company />} />
        <Route path='/commercial' element = {<Commercial />} />
        <Route path='/popup' element = {<Popup />} />
        <Route path='/shop' element = {<Shop />} />
        <Route path='/technology' element = {<Technology />} />
      </Route>

    )
  )
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
