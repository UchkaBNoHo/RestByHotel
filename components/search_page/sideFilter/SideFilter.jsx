/* eslint-disable no-unused-vars */
import { CiWifiOn } from "react-icons/ci";
import { PiTreeLight } from "react-icons/pi";
import { PiDogThin } from "react-icons/pi";
import { PiCampfireThin } from "react-icons/pi";
import { PiTelevisionSimpleThin } from "react-icons/pi";
import { PiSnowflakeThin } from "react-icons/pi";
import { PiEyeThin } from "react-icons/pi";
import { PiBathtubThin } from "react-icons/pi";
import { PiWavesThin } from "react-icons/pi";
import { PiFlowerTulipThin } from "react-icons/pi";
import { PiCarThin } from "react-icons/pi";
import { LiaBathSolid } from "react-icons/lia";
import { PiThermometerHotThin } from "react-icons/pi";

const SideFilter = () => {
  return (
    <div className="w-[30%] max-lg:w-full mt-7 sticky top-6 overflow-y-scroll h-screen pr-6">
      <div className="flex justify-between items-center">
        <h1 className="font-medium text-2xl">Filters</h1>
        <span className="text-[#8f8f8f] text-3.5">Filter</span>
      </div>
      <div className="">
        <div className="mt-6">
          <h2 className="font-medium">Price</h2>
          <div className="flex justify-between items-center gap-5 mt-2 max-[560px]:gap-2">
            <input
              type="number"
              placeholder="$ Min"
              id="minPrice"
              name="minPrice"
              min={0}
              max={100000}
              className="w-full border border-[#8f8f8f] rounded-lg p-2.5 py-3.5 outline-none"
            />
            <input
              type="number"
              placeholder="$ Max"
              id="maxPrice"
              name="maxPrice"
              min={0}
              max={100000}
              className="w-full border border-[#8f8f8f] rounded-lg p-2.5 py-3.5 outline-none"
            />
          </div>
        </div>
        <div className="mt-8 max-md:mt-4">
          <h2 className="font-medium">City</h2>
          <div className="mt-2">
            <input
              type="text"
              placeholder="City"
              id="city"
              name="city"
              className="w-full border border-[#8f8f8f] rounded-lg p-2.5 py-3.5 outline-none"
            />
          </div>
        </div>
        <div className="mt-8 max-md:mt-4">
          <h2 className="font-medium">Property Type</h2>
          <div className="mt-2">
            <select
              name="type"
              id=""
              className="w-full border border-[#8f8f8f] rounded-lg p-2.5 py-3.5 outline-none"
            >
              <option value="apartment">Apartment</option>
              <option value="villa">Villa</option>
              <option value="house">House</option>
              <option value="hostel">Hostel</option>
              <option value="guest">Guest House</option>
            </select>
          </div>
        </div>
        <div className="mt-8 max-md:mt-4">
          <h2 className="font-medium">Conveniences</h2>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-2">
            <input type="checkbox" name="WiFi" id="WiFi" className="hidden" />
            <label
              htmlFor="WiFi"
              className="flex justify-center items-center gap-2 px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer border-[0.6px]"
            >
              <CiWifiOn className="text-[18px] text-[#8f8f8f]" />
              <span className="">WiFi</span>
            </label>
            <input
              type="checkbox"
              name="in the woods"
              id="in the woods"
              className="hidden"
            />
            <label
              htmlFor="in the woods"
              className="flex justify-center items-center gap-2 px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer border-[0.6px]"
            >
              <CiWifiOn className="text-[18px] text-[#8f8f8f]" />
              <span className="">in the woods</span>
            </label>
            <input type="checkbox" name="Pool" id="Pool" className="hidden" />
            <label
              htmlFor="Pool"
              className="flex justify-center items-center gap-2 px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer border"
            >
              <CiWifiOn className="text-[18px] text-[#8f8f8f]" />
              <span className="">Pool</span>
            </label>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiDogThin className="text-[18px] text-[#8f8f8f]" />
              <span>Dog Friendly</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiTelevisionSimpleThin className="text-[18px] text-[#8f8f8f]" />
              <span>TV</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiEyeThin className="text-[18px] text-[#8f8f8f]" />
              <span>Mountain view</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiSnowflakeThin className="text-[18px] text-[#8f8f8f]" />
              <span>Air conditioning</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiBathtubThin className="text-[18px] text-[#8f8f8f]" />
              <span>Bath</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiWavesThin className="text-[18px] text-[#8f8f8f]" />
              <span>Lakes & Rivers</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiFlowerTulipThin className="text-[18px] text-[#8f8f8f]" />
              <span>Backyard</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiCarThin className="text-[18px] text-[#8f8f8f]" />
              <span>Free parking</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <LiaBathSolid className="text-[18px] text-[#8f8f8f]" />
              <span>Hot water</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiThermometerHotThin className="text-[18px] text-[#8f8f8f]" />
              <span>Temperature</span>
            </div>
          </div>
        </div>
        <div className="mt-8 max-md:mt-4">
          <h2 className="font-medium">Conveniences</h2>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-2">
            <input type="checkbox" name="WiFi" id="WiFi" className="hidden" />
            <label
              htmlFor="WiFi"
              className="flex justify-center items-center gap-2 px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer border-[0.6px]"
            >
              <CiWifiOn className="text-[18px] text-[#8f8f8f]" />
              <span className="">WiFi</span>
            </label>
            <input
              type="checkbox"
              name="in the woods"
              id="in the woods"
              className="hidden"
            />
            <label
              htmlFor="in the woods"
              className="flex justify-center items-center gap-2 px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer border-[0.6px]"
            >
              <CiWifiOn className="text-[18px] text-[#8f8f8f]" />
              <span className="">in the woods</span>
            </label>
            <input type="checkbox" name="Pool" id="Pool" className="hidden" />
            <label
              htmlFor="Pool"
              className="flex justify-center items-center gap-2 px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer border"
            >
              <CiWifiOn className="text-[18px] text-[#8f8f8f]" />
              <span className="">Pool</span>
            </label>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiDogThin className="text-[18px] text-[#8f8f8f]" />
              <span>Dog Friendly</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiTelevisionSimpleThin className="text-[18px] text-[#8f8f8f]" />
              <span>TV</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiEyeThin className="text-[18px] text-[#8f8f8f]" />
              <span>Mountain view</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiSnowflakeThin className="text-[18px] text-[#8f8f8f]" />
              <span>Air conditioning</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiBathtubThin className="text-[18px] text-[#8f8f8f]" />
              <span>Bath</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiWavesThin className="text-[18px] text-[#8f8f8f]" />
              <span>Lakes & Rivers</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiFlowerTulipThin className="text-[18px] text-[#8f8f8f]" />
              <span>Backyard</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiCarThin className="text-[18px] text-[#8f8f8f]" />
              <span>Free parking</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <LiaBathSolid className="text-[18px] text-[#8f8f8f]" />
              <span>Hot water</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiThermometerHotThin className="text-[18px] text-[#8f8f8f]" />
              <span>Temperature</span>
            </div>
          </div>
        </div>
        <div className="mt-8 max-md:mt-4">
          <h2 className="font-medium">Conveniences</h2>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-2">
            <input type="checkbox" name="WiFi" id="WiFi" className="hidden" />
            <label
              htmlFor="WiFi"
              className="flex justify-center items-center gap-2 px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer border-[0.6px]"
            >
              <CiWifiOn className="text-[18px] text-[#8f8f8f]" />
              <span className="">WiFi</span>
            </label>
            <input
              type="checkbox"
              name="in the woods"
              id="in the woods"
              className="hidden"
            />
            <label
              htmlFor="in the woods"
              className="flex justify-center items-center gap-2 px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer border-[0.6px]"
            >
              <CiWifiOn className="text-[18px] text-[#8f8f8f]" />
              <span className="">in the woods</span>
            </label>
            <input type="checkbox" name="Pool" id="Pool" className="hidden" />
            <label
              htmlFor="Pool"
              className="flex justify-center items-center gap-2 px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer border"
            >
              <CiWifiOn className="text-[18px] text-[#8f8f8f]" />
              <span className="">Pool</span>
            </label>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiDogThin className="text-[18px] text-[#8f8f8f]" />
              <span>Dog Friendly</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiTelevisionSimpleThin className="text-[18px] text-[#8f8f8f]" />
              <span>TV</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiEyeThin className="text-[18px] text-[#8f8f8f]" />
              <span>Mountain view</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiSnowflakeThin className="text-[18px] text-[#8f8f8f]" />
              <span>Air conditioning</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiBathtubThin className="text-[18px] text-[#8f8f8f]" />
              <span>Bath</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiWavesThin className="text-[18px] text-[#8f8f8f]" />
              <span>Lakes & Rivers</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiFlowerTulipThin className="text-[18px] text-[#8f8f8f]" />
              <span>Backyard</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiCarThin className="text-[18px] text-[#8f8f8f]" />
              <span>Free parking</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <LiaBathSolid className="text-[18px] text-[#8f8f8f]" />
              <span>Hot water</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiThermometerHotThin className="text-[18px] text-[#8f8f8f]" />
              <span>Temperature</span>
            </div>
          </div>
        </div>
        <div className="mt-8 max-md:mt-4">
          <h2 className="font-medium">Conveniences</h2>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-2">
            <input type="checkbox" name="WiFi" id="WiFi" className="hidden" />
            <label
              htmlFor="WiFi"
              className="flex justify-center items-center gap-2 px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer border-[0.6px]"
            >
              <CiWifiOn className="text-[18px] text-[#8f8f8f]" />
              <span className="">WiFi</span>
            </label>
            <input
              type="checkbox"
              name="in the woods"
              id="in the woods"
              className="hidden"
            />
            <label
              htmlFor="in the woods"
              className="flex justify-center items-center gap-2 px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer border-[0.6px]"
            >
              <CiWifiOn className="text-[18px] text-[#8f8f8f]" />
              <span className="">in the woods</span>
            </label>
            <input type="checkbox" name="Pool" id="Pool" className="hidden" />
            <label
              htmlFor="Pool"
              className="flex justify-center items-center gap-2 px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer border"
            >
              <CiWifiOn className="text-[18px] text-[#8f8f8f]" />
              <span className="">Pool</span>
            </label>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiDogThin className="text-[18px] text-[#8f8f8f]" />
              <span>Dog Friendly</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiTelevisionSimpleThin className="text-[18px] text-[#8f8f8f]" />
              <span>TV</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiEyeThin className="text-[18px] text-[#8f8f8f]" />
              <span>Mountain view</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiSnowflakeThin className="text-[18px] text-[#8f8f8f]" />
              <span>Air conditioning</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiBathtubThin className="text-[18px] text-[#8f8f8f]" />
              <span>Bath</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiWavesThin className="text-[18px] text-[#8f8f8f]" />
              <span>Lakes & Rivers</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiFlowerTulipThin className="text-[18px] text-[#8f8f8f]" />
              <span>Backyard</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiCarThin className="text-[18px] text-[#8f8f8f]" />
              <span>Free parking</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <LiaBathSolid className="text-[18px] text-[#8f8f8f]" />
              <span>Hot water</span>
            </div>
            <div className="flex gap-2 items-center px-4 py-3 rounded-xl cshadow hover:shadow-lg duration-200 cursor-pointer">
              <PiThermometerHotThin className="text-[18px] text-[#8f8f8f]" />
              <span>Temperature</span>
            </div>
          </div>
        </div>
        <div className="mt-8 w-full bg-black rounded-3.5 text-center py-3 cursor-pointer mb-6 hover:bg-gray-800 duration-150">
          <span className="text-white font-medium">APPLY</span>
        </div>
      </div>
    </div>
  );
};

export default SideFilter;
