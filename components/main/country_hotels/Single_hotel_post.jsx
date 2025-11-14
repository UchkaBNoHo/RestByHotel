import Image from "next/image";
import { IoIosHeartEmpty } from "react-icons/io";
import { MdOutlineMeetingRoom } from "react-icons/md";
import { LiaBathSolid } from "react-icons/lia";
import { LuBedDouble } from "react-icons/lu";
import { BsPeople } from "react-icons/bs";

const Single_hotel_post = ({
  image,
  guests,
  totalRoom,
  bed,
  amount,
  title,
}) => {
  return (
    <div className="w-full rounded-2xl relative h-[360px] px-4 py-2.5 cursor-pointer">
      <div className="p-2 rounded-full absolute top-3 right-3 z-40 bg-[#fffefa] cursor-pointer">
        <IoIosHeartEmpty size={18} />
      </div>
      <Image
        fill
        style={{ objectFit: "cover" }}
        className="rounded-2xl"
        src={image}
        alt="Hotel"
      />
      <div className="absolute inset-0 bg-linear-to-t rounded-2xl from-[rgba(0,0,0,0.5)] to-[rgba(0,0,0,0)] to-70% "></div>
      <div className="absolute z-50 flex flex-col bottom-2.5">
        <h2 className="w-[60%] text-[26px] text-[#fffefa] mb-2 leading-8">
          {title}
        </h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 mb-1">
            <BsPeople color="#d1d5dc" />
            <h3 className="text-gray-300 text-[14px] font-extralight">
              {guests} Guests
            </h3>
          </div>
          <div className="flex items-center gap-1 mb-1">
            <MdOutlineMeetingRoom color="#d1d5dc" />
            <h3 className="text-gray-300 text-[14px] font-extralight">
              {totalRoom} Rooms
            </h3>
          </div>
          <div className="flex items-center gap-1 mb-1">
            <LuBedDouble color="#d1d5dc" />
            <h3 className="text-gray-300 text-[14px] font-extralight">
              {bed} Beds
            </h3>
          </div>
        </div>
        <div className="">
          <p className="text-[#ace17b] text-[1.2rem]">${amount}/night</p>
        </div>
      </div>
    </div>
  );
};

export default Single_hotel_post;
