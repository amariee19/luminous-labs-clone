import type { BenefitCardType } from "../types";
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
const BenefitsCard = ({
  image,
  heading,
  parag1,
  MetricComponent,
  ...rest
}: BenefitCardType) => {
  return (
    <div className="flex flex-col lg:flex-row w-full max-w-[1100px] mx-auto gap-4 sm:gap-6 lg:gap-8 h-auto lg:h-[430px] bg-[#F2ECE2] rounded-3xl overflow-hidden">
      {/* Image div */}
      <div className="relative w-full lg:w-[35%] shrink-0">
        <img
          src={image}
          alt=""
          className="rounded-2xl sm:rounded-3xl h-[300px] lg:h-full w-full object-cover"
        />

        {/* {MetricComp} */}
        <div className="absolute top-2/3 w-full h-full">
          <MetricComponent />
        </div>
      </div>

      {/* Other half */}
      <div className="flex flex-col w-full lg:w-[65%] items-start justify-between py-6 sm:py-8 lg:py-10 px-4 sm:px-6 lg:px-3.5">
        <div>
          <h3 className="font-bold text-xl sm:text-2xl lg:text-3xl mb-2">
            {heading}
          </h3>
          <p className="text-[#00000080] text-sm sm:text-base">{parag1}</p>
        </div>
        <div className="flex flex-col gap-4 sm:gap-6">
          <p className="text-[#00000080] text-sm sm:text-base">{rest.parag2}</p>
          <div className="flex text-[#00000080] gap-2 sm:gap-2.5 w-full flex-col sm:flex-row">
            {rest.comp2Content.map((content, index) => (
              <div
                key={index}
                className="rounded-3xl border border-[#0000001a] flex h-19.5 p-3 flex-1"
              >
                <div className="flex w-32.5 flex-wrap gap-1">{content}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenefitsCard;
