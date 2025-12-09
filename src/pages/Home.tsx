// import type {LucideIcon} from "lucide-react"
// import  { ArrowRight } from "lucide";
import { ArrowRight } from "lucide-react";
import ApplicationCard from "../components/ApplicationCard";
import FadeInScroll from "../components/ui/FadeInScroll";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import type { BenefitCardType } from "../types";
import Metric1 from "../components/Metric1";
import BenefitsCard from "../components/BenefitsCard";
// import { NavbarDemo } from "../components/MainNavbar";
export interface applicationArrayType {
  id: number;
  image: string;
  alt: string;
  text: string;
  application: string;
}
const applications: applicationArrayType[] = [
  {
    id: 1,
    image:
      "https://cdn.prod.website-files.com/671898ae57fbee5bf1da9fba/6748577ad24e2f2050ddaf30_man.webp",
    alt: "Man in a white t-shirt looking forward",
    text: "Stay your best self always",
    application: "Wellbeing",
  },
  {
    id: 2,
    image:
      "https://cdn.prod.website-files.com/671898ae57fbee5bf1da9fba/673c1a67dd8dc2f34eb35582_Portrait%20of%20Black%20Woman%203.webp",
    alt: "Young lady",
    text: "Optimize your fertility, cycle and menopause naturally",
    application: "Women's health",
  },
  {
    id: 3,
    image:
      "https://cdn.prod.website-files.com/671898ae57fbee5bf1da9fba/671b4edb7e08b9f23ffd16d8_Smiling%20Woman%20Purple%20Glasses%201.webp",
    alt: "Old woman smiling",
    text: "Fuel your cells for a supercharged life",
    application: "Longevity",
  },
];

const benefits: BenefitCardType[] = [
  {
    image:
      "https://cdn.prod.website-files.com/671898ae57fbee5bf1da9fba/674033244546d6ee0abb7478_Frame%202087331480-2.webp",
    MetricComponent: Metric1,
    heading: "Optimized Female Health",
    parag1:
      "Red light therapy can effectively support your fertility in the long term.",
    parag2:
      "By increasimg blood flow, supporting tissue regeneration and balancing hormones, CellLight support your uterus and ovaries naturally",
    comp2Content: ["Promotes Healthy Tissue", "Balances your hormones"],
  },
];
const Home = () => {
  const navigate = useNavigate();
  const [zoomImg, setZoomImg] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (zoomImg) {
      console.log("Image zoomed");
    } else {
      console.log("Not zoomed");
    }
  }, [zoomImg]);
  const handleImgClick = () => {
    // setZoomImg(!zoomImg);
  };
  const handleMouseOver = () => {
    setMessage("Mouse is over the button");
    console.log(message);
    setZoomImg(true);
  };
  const handleMouseOut = () => {
    setMessage("Mouse is off the button");
    console.log(message);
    setZoomImg(false);
  };
  return (
    <div className="w-full py-10">
      <div className="h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-[90vh] w-full relative">
        <img
          src="https://cdn.prod.website-files.com/671898ae57fbee5bf1da9fba/673daa20f8d824dc60d87727_6ca5979b6f014ba47a22c3f88928aabc_bg-1.webp"
          alt="hero"
          className="w-full h-full object-cover rounded-2xl md:rounded-3xl lg:rounded-4xl"
        />
        <div className="absolute bottom-5 sm:bottom-8 md:bottom-16 flex flex-col text-black w-full font-outfit px-4">
          <p className="text-center text-gray-300 opacity-60 text-xs sm:text-sm md:text-lg">
            Red Light Therapy: proven, safe, and non-invasive
          </p>
          <h2 className="text-center text-white text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-2">
            Your cells, supercharged
          </h2>
        </div>
      </div>
      {/* Section below header */}
      <section className="my-16 sm:my-24 md:my-32 lg:my-52">
        <FadeInScroll>
          <div className="flex flex-col text-center justify-between items-center space-y-1 sm:space-y-0.5 text-sm sm:text-base md:text-lg lg:text-[20px] font-outfit px-4">
            <div>
              <p className="text-black text-sm sm:text-base md:text-lg lg:text-[20px]">
                In 2050, your material wealth will not be
              </p>
            </div>

            <div className="flex flex-row items-center flex-wrap justify-center gap-1 sm:gap-0">
              <p className="text-[#0000004D]">impressive. Your VO2Max</p>
              <img
                src="https://cdn.prod.website-files.com/671898ae57fbee5bf1da9fba/671a443699cfb0f4ec724439_Screenshot%202024-09-12%20at%2018.26.59%20(1).webp"
                alt="lady-img"
                className="h-6 sm:h-7 md:h-8 lg:h-9 scale-100 duration-500 hover:scale-110 hover:duration-500 mx-1 sm:mx-2"
              />
              <p className="text-[#0000004D]">speed of aging,</p>
            </div>

            <div className="flex flex-row items-center flex-wrap justify-center gap-1 sm:gap-0">
              <p className="text-[#0000004D]">HRV</p>
              <img
                src="https://cdn.prod.website-files.com/671898ae57fbee5bf1da9fba/671b4e6f73152ac6a0fbb444_Screenshot%202024-09-12%20at%2018.26.59-2.webp"
                alt="hrv-img"
                className="h-6 sm:h-7 md:h-8 lg:h-9 scale-100 duration-500 hover:scale-110 hover:duration-500 mx-1 sm:mx-2"
              />
              <p className="text-[#0000004D]">and body fat percentage</p>
              <img
                src="https://cdn.prod.website-files.com/671898ae57fbee5bf1da9fba/671b4e7fc91b3fa9f76f342b_Screenshot%202024-09-12%20at%2018.26.59.webp"
                alt="body-fat-img"
                className="h-6 sm:h-7 md:h-8 lg:h-9 scale-100 duration-500 hover:scale-110 hover:duration-500 mx-1 sm:mx-2"
              />
              <p className="text-[#0000004D]">will be</p>
            </div>
          </div>
        </FadeInScroll>
      </section>
      {/* Applications Section */}
      <FadeInScroll>
        <div className="font-outfit flex flex-col items-center justify-center w-full px-4">
          <h3 className="text-xs sm:text-sm text-[#0000004D]">Applications</h3>
          <h2 className="text-black text-base sm:text-lg md:text-xl lg:text-[20px] font-normal">
            Start Shaping Your Tomorrow
          </h2>
        </div>
        <div className="flex w-full overflow-x-auto overflow-y-hidden justify-start md:justify-center items-center gap-3 sm:gap-4 md:gap-5 bg-[#fcf8f1] px-4 sm:px-6 md:px-7 my-3 pb-2">
          {applications.map((item, id) => {
            return (
              <ApplicationCard
                key={id}
                id={item.id}
                image={item.image}
                alt={item.alt}
                text={item.text}
                application={item.application}
              />
            );
          })}
        </div>
      </FadeInScroll>
      <div className="w-full flex items-center justify-center my-6 sm:my-8 md:my-10 px-4">
        <button
          className="w-full sm:w-[180px] max-w-[200px] py-3 flex items-center justify-center hover:gap-8 transition-all duration-300 gap-1.5 rounded-3xl text-sm bg-black text-white"
          onClick={() => navigate("/shop")}
        >
          <span>All products</span>
          <ArrowRight size={21} strokeWidth={1} className="pt-0.5" />
        </button>
      </div>
      {/* Wear kini */}
      <div className="relative w-full flex justify-center">
        <img
          src="https://cdn.prod.website-files.com/671898ae57fbee5bf1da9fba/686653b6258546b44cfc6931_banner-bg-4.webp"
          alt="red-gradient-bg"
          className="w-full max-w-[1200px] h-[80vh] sm:h-[90vh] md:h-screen lg:h-[90vh] rounded-2xl md:rounded-3xl object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center max-w-[1300px] mx-auto">
          <div className="text-center w-full flex justify-center px-4">
            <h1 className="absolute top-6 sm:top-10 md:top-14 flex flex-col text-xl sm:text-2xl md:text-3xl lg:text-4xl w-[90%] sm:w-[80%] md:w-[70%]">
              <span className="text-white font-bold">Meet Kini</span>
              <span className="text-[#fcece280] mt-2">
                the first wearable using non-invasive light technology to
                support and improve female longevity
              </span>
            </h1>
          </div>
          {/* image div */}
          <div className="w-full flex justify-center">
            <img
              src="https://cdn.prod.website-files.com/671898ae57fbee5bf1da9fba/673daf8686019b7dff3699ab_kini.webp"
              alt=""
              className={`absolute bottom-0 w-full sm:w-[90%] md:w-[80%] lg:w-[1000px] h-[60%] sm:h-[65%] md:h-[70%] lg:h-[80%] object-contain transition-all duration-1000 ${
                zoomImg ? `scale-105 bottom-3.5` : `scale-100`
              }`}
            />
            <div className="w-[90%] sm:w-[80%] md:w-[70%] lg:w-[50%] flex flex-col sm:flex-row justify-between px-4 sm:px-6 py-3 sm:py-2 rounded-2xl md:rounded-4xl backdrop-blur-lg bg-black/40 absolute bottom-4 sm:bottom-6 md:bottom-8 items-center gap-3 sm:gap-0">
              <p className="text-white text-sm sm:text-md">
                Get to know Kini now!
              </p>
              <div className="flex gap-3 items-center">
                <p className="text-white text-xl sm:text-2xl">149,00</p>
                <button
                  className="bg-white p-2 px-4 sm:p-3 sm:px-5 rounded-3xl text-sm sm:text-base"
                  onClick={handleImgClick}
                  onMouseOver={handleMouseOver}
                  onMouseLeave={handleMouseOut}
                >
                  Buy now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* benefits section */}
      <section className="mt-12 sm:mt-16 md:mt-20 lg:mt-28 px-4">
        <FadeInScroll>
          <div className="flex flex-col w-full text-center">
            <h3 className="text-xs sm:text-sm text-[#0000004D]">Benefits</h3>
            <h2 className="text-black text-base sm:text-lg md:text-xl lg:text-[23px] font-semibold">
              Feel the difference in every aspect
            </h2>
          </div>
        </FadeInScroll>
        {/* <FadeInScroll> */}
          <div className="flex w-full justify-center items-center mt-8">
            {benefits.map((benefit, index) => {
              return (
                <div
                  key={index}
                  className="grid grid-cols-1 justify-center w-full gap-6"
                >
                  <BenefitsCard
                    image={benefit.image}
                    MetricComponent={Metric1}
                    heading={benefit.heading}
                    parag1={benefit.parag1}
                    parag2={benefit.parag2}
                    comp2Content={benefit.comp2Content}
                  />
                  <BenefitsCard
                    image={benefit.image}
                    MetricComponent={Metric1}
                    heading={benefit.heading}
                    parag1={benefit.parag1}
                    parag2={benefit.parag2}
                    comp2Content={benefit.comp2Content}
                  />
                  <BenefitsCard
                    image={benefit.image}
                    MetricComponent={Metric1}
                    heading={benefit.heading}
                    parag1={benefit.parag1}
                    parag2={benefit.parag2}
                    comp2Content={benefit.comp2Content}
                  />
                  <BenefitsCard
                    image={benefit.image}
                    MetricComponent={Metric1}
                    heading={benefit.heading}
                    parag1={benefit.parag1}
                    parag2={benefit.parag2}
                    comp2Content={benefit.comp2Content}
                  />
                  <BenefitsCard
                    image={benefit.image}
                    MetricComponent={Metric1}
                    heading={benefit.heading}
                    parag1={benefit.parag1}
                    parag2={benefit.parag2}
                    comp2Content={benefit.comp2Content}
                  />
                </div>
              );
            })}
          </div>
        {/* </FadeInScroll> */}
      </section>
      {/* <Metric1 /> */}
    </div>
  );
};

export default Home;
