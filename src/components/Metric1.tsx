import CountUp from "./ui/CountUp";

const Metric1 = () => {
  return (
    <div className="backdrop-blur-md w-[70%] h-[30%] pl-5 py-5 p-4 mx-4 rounded-4xl text-amber-50 flex  flex-col justify-between">
      <p className="text-sm pl-2">UTERINE BLOOD FLOW: OPTIMAL</p>
      {/* Section below */}
      <div className="flex   gap-20  ">
        {/* section 1 */}
        <div className="flex flex-col">
          <p className="text-xs font-light">PI</p>
          <CountUp
            from={0}
            to={100}
            separator=","
            direction="up"
            duration={1}
            className="count-up-text "
          />
        </div>
        {/* section 2 */}
        <div className="flex flex-col">
          <p className="text-xs font-light">RI</p>
          <CountUp
            from={0}
            to={100}
            separator=","
            direction="up"
            duration={1}
            className="count-up-text"
          />
        </div>
        {/* Section 3 */}
        <div className="flex flex-col">
          <p className="text-xs font-light">S/D</p>
          <CountUp
            from={0}
            to={100}
            separator=","
            direction="up"
            duration={1}
            className="count-up-text"
          />
        </div>
      </div>
    </div>
  );
};

export default Metric1;
