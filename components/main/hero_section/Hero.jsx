"use client";

import Image from "next/image";
import { TbLocationPin } from "react-icons/tb";
import { MdOutlinePriceChange } from "react-icons/md";
import { LiaBedSolid } from "react-icons/lia";
import { CiSearch } from "react-icons/ci";
import { useState } from "react";

const Hero = () => {
  const [countryValue, setCountryValue] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  console.log(countryValue);

  const countries = [
    "Tokyo",
    "Beijing",
    "Seoul",
    "Ulaanbaatar",
    "Hong Kong",
    "USA",
    "Dubai",
    "Singapore",
    "Hawai",
    "Bali",
  ];

  return (
    <div className="w-full relative min-h-screen">
      <Image
        fill
        style={{ objectFit: "cover", objectPosition: "top" }}
        className="rounded-3xl bg-top"
        src={"/Hero_img.jpg"}
        alt="Hotel"
      />
      {/* overlay */}
      <div className="absolute z-40 inset-0 rounded-3xl bg-[rgba(0,0,0,0.4)]"></div>
      <div className="relative z-50 bottom-0 flex justify-center items-center flex-col pt-44">
        <div className="text-[#fafffb] text-[4rem] max-w-[70%] text-center">
          Experience Comfort and Luxury Wherever You Go.
        </div>
        <div className="font-light text-[#b4e289] text-[1.1rem]">
          Your perfect stay, just a click away
        </div>
        {/* Form section */}
        <form className="relative bg-[#fffefa] w-[76%] mt-12 flex justify-between items-center rounded-[22px] p-3.5">
          {/* Location */}
          <div className="flex items-center gap-3 px-4 py-2 border rounded-[11px] border-gray-400">
            <div className="flex justify-center p-2 rounded-full bg-[#e5e9ee]">
              <TbLocationPin size={24} />
            </div>
            <div className="flex flex-col">
              <label htmlFor="locationInput" className="text-[14px]">
                Where to
              </label>
              <input
                id="locationInput"
                type="text"
                placeholder="Country"
                className="text-[17px] outline-none"
                value={countryValue}
                onChange={(e) => {
                  setCountryValue(e.target.value);
                }}
                onFocus={() => {
                  setShowDropdown(true);
                }}
              />
            </div>
          </div>
          {/* Price */}
          <div className="flex items-center gap-3 px-4 py-2 border rounded-[11px] border-gray-400">
            <div className="flex justify-center p-2 rounded-full bg-[#e5e9ee]">
              <MdOutlinePriceChange size={24} />
            </div>
            <div className="flex flex-col">
              <label htmlFor="locationInput" className="text-[14px]">
                Price
              </label>
              <input
                id="locationInput"
                type="text"
                placeholder="Type your ideal price"
                className="text-[17px] outline-none"
              />
            </div>
          </div>
          {/* Beds number */}
          <div className="flex items-center gap-3 px-4 py-2 border rounded-[11px] border-gray-400">
            <div className="flex justify-center p-2 rounded-full bg-[#e5e9ee]">
              <LiaBedSolid size={24} />
            </div>
            <div className="flex flex-col">
              <label htmlFor="locationInput" className="text-[14px]">
                Number of rooms
              </label>
              <input
                id="locationInput"
                type="text"
                placeholder="Rooms"
                className="text-[17px] outline-none"
              />
            </div>
          </div>
          {/* Button */}
          <button className="flex justify-center items-center gap-1.5 py-3.5 px-6 rounded-[11px] bg-[#ace17b] cursor-pointer hover:bg-[#6fd114] duration-100 ease-in">
            <CiSearch />
            <p className="text-[15px]">Search</p>
          </button>
          {/* dropdown */}
          {showDropdown && (
            <div className="bg-[#fffefa] absolute top-[106%] left-0 w-[60%] rounded-lg px-6 py-2.5">
              <h2 className="text-[15px] font-bold mb-3.5 pl-2">
                Popular Destinations
              </h2>
              <div className="grid grid-cols-5">
                {countries.map((country) => (
                  <button
                    key={country}
                    className="text-[15px] pl-2 py-3 hover:bg-blue-50 duration-100 ease-in rounded-md text-start cursor-pointer"
                    onClick={() => {
                      setCountryValue(country);
                      setShowDropdown(false);
                    }}
                  >
                    {country}
                  </button>
                ))}
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Hero;
