import Single_category from "@/components/common ui/category/Single_category";
import Single_hotel_post from "../country_hotels/Single_hotel_post";

const Main_content = () => {
  return (
    <>
      <div className="pt-16 text-center">
        <h1 className="text-[2.6rem] font-extrabold">Explore Our Hotels</h1>
        <p className="text-gray-400">
          Discover handpicked stays that are luxury and practically
        </p>
      </div>
      {/* // Category section // Country */}
      <div className="flex gap-3 pt-8">
        <Single_category country="Apartment" />
        <Single_category country="Hotel" />
        <Single_category country="Luxury" />
        <Single_category country="Newton" />
        <Single_category country="Hold" />
      </div>
      {/* Hotels info post */}
      <div className="w-full mt-7 grid grid-cols-3 gap-6">
        <Single_hotel_post
          image="/hotel_post1.jpg"
          room_type="5"
          amount="276"
        />
        <Single_hotel_post
          image="/hotel_post2.jpg"
          room_type="2"
          amount="553"
        />
        <Single_hotel_post
          image="/hotel_post3.jpg"
          room_type="1"
          amount="261"
        />
        <Single_hotel_post
          image="/hotel_post4.jpg"
          room_type="6"
          amount="721"
        />
        <Single_hotel_post
          image="/hotel_post5.jpg"
          room_type="4"
          amount="224"
        />
        <Single_hotel_post
          image="/hotel_post6.jpg"
          room_type="3"
          amount="632"
        />
      </div>
    </>
  );
};

export default Main_content;
