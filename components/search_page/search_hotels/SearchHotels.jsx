"use client";

import SingleSearchHotel from "@/components/common ui/single_search_hotel/SingleSearchHotel";
import dynamic from "next/dynamic";
import { useState } from "react";
import { CiMap } from "react-icons/ci";
import { MdOutlineCancel } from "react-icons/md";

const HotelMap = dynamic(() => import("@/components/map/HotelMap"), {
  ssr: "false",
});

const SearchHotels = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  return (
    <div className="w-[67%] flex flex-col overflow-hidden">
      <div className="flex items-center justify-between">
        <p className="text-[16px] pt-8 pb-6">94 hotels found</p>
        <div
          className="flex items-center gap-2.5 px-5 py-2.5 rounded-lg border border-gray-400 cursor-pointer hover:shadow-lg duration-200"
          onClick={() => setShowSidebar(true)}
        >
          <CiMap size={21} />
          <p className="text-[16px]">Open maps</p>
        </div>
      </div>
      <div className="w-full flex flex-col gap-6">
        <SingleSearchHotel
          image="/hotel_post1.jpg"
          totalRoom="5"
          amount="276"
          guests="4"
          bed="2"
          title="Hidden Quill, USA"
        />
        <SingleSearchHotel
          image="/hotel_post2.jpg"
          totalRoom="2"
          amount="553"
          guests="5"
          bed="3"
          title="New Jersey, All along"
        />
        <SingleSearchHotel
          image="/hotel_post3.jpg"
          totalRoom="1"
          amount="261"
          guests="7"
          bed="4"
          title="Arm Strong lady Gaga"
        />
        <SingleSearchHotel
          image="/hotel_post4.jpg"
          totalRoom="6"
          amount="721"
          guests="3"
          bed="1"
          title="Supernova I'm UchkaBnoHo"
        />
        <SingleSearchHotel
          image="/hotel_post5.jpg"
          totalRoom="4"
          amount="224"
          guests="4"
          bed="2"
          title="Little nightmare ||| - Part 1"
        />
        <SingleSearchHotel
          image="/hotel_post6.jpg"
          totalRoom="3"
          amount="632"
          guests="7"
          bed="5"
          title="Days Gone, Red Dead Redemption"
        />
      </div>
      {/* Sidebar */}
      {showSidebar && (
        <div
          className="fixed inset-0 bg-black/40"
          onClick={() => setShowSidebar(false)}
        ></div>
      )}
      <div
        className={`fixed z-50 right-0 top-0 bottom-0 w-[600px] px-4 bg-[#fffefa] transition-transform duration-200 ease-in ${
          showSidebar ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between py-2.5 border-b border-gray-200">
          <h2 className="text-[17px]">Map</h2>
          <div
            className="flex items-center gap-2.5 px-5 py-2.5 rounded-lg border border-gray-400 cursor-pointer hover:shadow-lg duration-200"
            onClick={() => setShowSidebar(false)}
          >
            <MdOutlineCancel size={21} />
            <p className="text-[16px]">Close maps</p>
          </div>
        </div>
        <div className="w-full py-5 rounded-lg outline-none h-[calc(100vh-60px)]">
          <HotelMap />
        </div>
      </div>
    </div>
  );
};

export default SearchHotels;
