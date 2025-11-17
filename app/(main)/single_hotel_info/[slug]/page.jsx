"use client";

import Footer from "@/components/main/footer/Footer";
import Navbar from "@/components/main/navbar/Navbar";
import { useParams } from "next/navigation";

const SingleHotelInfo = () => {
  const params = useParams();
  console.log(params);

  return (
    <div className="max-w-[1450px] m-auto">
      <Navbar nav="propert list" />
      <div className=""></div>
      <Footer />
    </div>
  );
};

export default SingleHotelInfo;
