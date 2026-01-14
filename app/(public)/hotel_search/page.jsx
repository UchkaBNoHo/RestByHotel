import Footer from "@/components/main/footer/Footer";
import Navbar from "@/components/main/navbar/Navbar";
import SearchHotels from "@/components/search_page/search_hotels/SearchHotels";
import SideFilter from "@/components/search_page/sideFilter/SideFilter";
import { connectDB } from "@/lib/mongodb";
import hotelModel from "@/model/hotelModel";
import toast, { Toaster } from "react-hot-toast";

export default async function Hotel_search({ searchParams }) {
  const params = await searchParams;
  const { country, minPrice, maxPrice, rooms, propertyType, amenities } =
    params;

  const filter = {};

  if (country) {
    filter.country = country;
  }
  if (minPrice || maxPrice) {
    filter.priceNight = {};
    if (minPrice) filter.priceNight.$gte = minPrice;
    if (maxPrice) filter.priceNight.$lte = maxPrice;
  }
  if (rooms != 0) {
    filter.rooms = rooms;
  }
  if (propertyType) {
    filter.propertyType = propertyType;
  }
  if (amenities) {
    filter.amenities = { $all: amenities.split(",") };
  }

  let filteredHotels;

  try {
    connectDB();
    const hotels = await hotelModel.find(filter).lean();

    filteredHotels = JSON.parse(JSON.stringify(hotels));
  } catch (error) {
    console.log(error);
  }

  return (
    <div className="w-full m-auto">
      <Navbar />
      <main className="w-full pt-4 flex justify-between px-6">
        <SideFilter />
        <SearchHotels hotels={filteredHotels} />
      </main>
      <Footer />
    </div>
  );
}
