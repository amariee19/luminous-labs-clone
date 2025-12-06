// import  { X } from "lucide"


const DiscountBanner = () => {
  return (
    <div className=" lg:mt-0 relative ">
      <img src="https://cdn.prod.website-files.com/671898ae57fbee5bf1da9fba/686653b6258546b44cfc6931_banner-bg-4.webp" alt="discount-banner" className="w-screen h-14 object-cover" />
      <div className="flex w-full justify-between items-center px-4 absolute lg:top-2 top-2">
        <p className="text-sm font-semibold">Live longer, feel stronger. Kini helps support healthy aging.</p>
        <div>
            <button className="px-3 py-1.5 rounded-3xl border border-pink-50 text-pink-50 transition duration-100 hover:text-black hover:bg-white ">Meet Kini</button>
            
        </div>
      </div>
      
    </div>
  )
}

export default DiscountBanner
