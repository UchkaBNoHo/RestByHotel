import Footer from "@/components/main/footer/Footer";
import Navbar from "@/components/main/navbar/Navbar";
import SearchHotels from "@/components/search_page/search_hotels/SearchHotels";
import SideFilter from "@/components/search_page/sideFilter/SideFilter";

const Hotel_search = () => {
  return (
    <div className="max-w-[1450px] m-auto">
      <Navbar nav="propert list" />
      <main className="w-full pt-4 flex justify-between px-6">
        <SideFilter />
        <SearchHotels />
      </main>
      <Footer />
    </div>
  );
};

export default Hotel_search;
