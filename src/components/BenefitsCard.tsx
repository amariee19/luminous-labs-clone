import type { BenefitCardType } from "../types"
// import Metric1 from "./Metric1"

// const benefits: BenefitCardType[] = [
//     {
//     image: "https://cdn.prod.website-files.com/671898ae57fbee5bf1da9fba/674033244546d6ee0abb7478_Frame%202087331480-2.webp",
//     MetricComponent: Metric1,
//     heading: "Optimized Female Health",
//     parag1: "Red light therapy can effectively support your fertility in the long term.",
//     parag2: "By increasimg blood flow, supporting tissue regeneration and balancing hormones, CellLight support your uterus and ovaries naturally",
//     comp2Content: [
//         "Promotes Healthy Tissue",
//         "Balances your hormones"
//     ]
//     }
// ]
const BenefitsCard = ({image, heading, parag1, MetricComponent , ...rest}: BenefitCardType) => {
  return (
    <div className="grid lg:grid-cols-2 sm:grid-cols-1 w-full h-[500px] ">
        {/* Image div */}
      <div className="relative w-[90%]">
        <div className="w-full">
            <img src={image} alt="" className="rounded-3xl h-[500px]"/>
        </div>
        
        {/* {MetricComp} */}
        <div className="absolute top-2/3 w-full h-full">
            <MetricComponent />
        </div>
        
      </div>

    {/* Other half */}
      <div className="flex flex-col w-full items-center justify-between h-full py-[10%]">
        <div>
            <h3 className="font-bold text-3xl">{heading}</h3>
            <p className="text-[#00000080]">{parag1}</p>
        </div>
        <div className="flex flex-col gap-6">
            <p className="text-[#00000080]">{rest.parag2}</p>
            <div className="flex text-[#00000080] gap-2.5 w-full">
                {
                    rest.comp2Content.map((content, index) => (
                        <div key={index} className="rounded-3xl border border-[#0000001a] flex h-19.5 p-3 flex-1">
                          <div className="flex w-32.5 flex-wrap gap-1">
                            {content}
                          </div>
                            
                        </div>
                    ))
                }
            </div>
        </div>

      </div>
    </div>
  )
}

export default BenefitsCard
