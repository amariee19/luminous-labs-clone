import { Outlet } from "react-router"
import {NavbarDemo} from "../components/MainNavbar"
import Footer from "../components/Footer"
import DiscountBanner from "../components/DiscountBanner"

const RootLayout = () => {
  return (
    <div className="mt-0 bg-[#fcf8f1]">
        <div className="fixed lg:top-0 left-0 right-0 z-50  ">
            <DiscountBanner />
        </div>
           
        
        
        <div className="relative m-10 pt-17 lg:mt-14 lg:pt-7">
            <NavbarDemo/>
            <Outlet />
        </div>
      
      <Footer />
    </div>
  )
}

export default RootLayout
