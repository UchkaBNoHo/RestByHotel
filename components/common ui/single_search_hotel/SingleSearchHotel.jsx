import Image from "next/image";
import { BsPeople } from "react-icons/bs";
import { IoIosHeartEmpty } from "react-icons/io";
import { LuBedDouble } from "react-icons/lu";
import { MdOutlineMeetingRoom } from "react-icons/md";

const SingleSearchHotel = ({
  image,
  amount,
  guests,
  bed,
  totalRoom,
  title,
}) => {
  return (
    <div className="border-y relative border-gray-200 py-6 flex gap-5 cursor-pointer hover:shadow-lg duration-200">
      <div className="p-2 rounded-full absolute top-3 right-3 z-40 border cursor-pointer">
        <IoIosHeartEmpty size={18} />
      </div>
      <div className="relative w-[24%] aspect-video rounded-lg">
        <Image
          fill
          style={{ objectFit: "cover" }}
          className="rounded-lg cursor-pointer"
          src={image}
          alt="Hotel"
        />
      </div>
      <div className="">
        <h2 className="w-[82%] text-[26px] text-black mb-2 leading-8 cursor-pointer">
          {title}
        </h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 mb-1">
            <BsPeople color="#1e2939" />
            <h3 className="text-gray-800 text-[14px] font-extralight">
              {guests} Guests
            </h3>
          </div>
          <div className="flex items-center gap-1 mb-1">
            <MdOutlineMeetingRoom color="#1e2939" />
            <h3 className="text-gray-800 text-[14px] font-extralight">
              {totalRoom} Rooms
            </h3>
          </div>
          <div className="flex items-center gap-1 mb-1">
            <LuBedDouble color="#1e2939" />
            <h3 className="text-gray-800 text-[14px] font-extralight">
              {bed} Beds
            </h3>
          </div>
        </div>
        <div className="">
          <p className="text-[#478111] text-[1.2rem]">${amount}/night</p>
        </div>
      </div>
    </div>
  );
};

export default SingleSearchHotel;
