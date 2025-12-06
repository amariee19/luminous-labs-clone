import type { applicationArrayType } from "../pages/Home";
import CategoryCircle from "./CategoryCircle";

const ApplicationCard = ({
  id,
  image,
  alt,
  text,
  application,
}: applicationArrayType) => {
  // Map each card ID to a color
  const colorMap: Record<number, "orange" | "pink" | "coral"> = {
    1: "orange",
    2: "pink",
    3: "coral",
  };

  return (
    <div className="bg-[#fdfcf9bb] rounded-3xl ">
      <div className="w-[277px]">
        <div className="w-full h-[199px]">
          <img src={image} alt={alt} className="object-cover rounded-3xl" />
        </div>

        <div className="h-[120px] my-1.5 pb-4 mx-5 flex flex-col justify-between">
          <p className="text-[#00000062]">{text}</p>

          {/* Button with expanding circle effect */}
          <div className=" p-3 w-full rounded-full border border-[#0000004D]  cursor-pointer flex gap-1.5 items-center ">
            {/* The expanding circle container - this is what scales */}
            <div className="   w-6 h-6 transition-all hover:duration-500 ">
              <CategoryCircle color={colorMap[id]} />
            </div>

            {/* Text that stays on top */}
            <p className=" transition-colors duration-300">
              {application}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationCard;
