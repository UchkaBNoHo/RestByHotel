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
          totalRoom="5"
          amount="276"
          guests="4"
          bed="2"
          title="Hidden Quill, USA"
        />
        <Single_hotel_post
          image="/hotel_post2.jpg"
          totalRoom="2"
          amount="553"
          guests="5"
          bed="3"
          title="New Jersey, All along"
        />
        <Single_hotel_post
          image="/hotel_post3.jpg"
          totalRoom="1"
          amount="261"
          guests="7"
          bed="4"
          title="Arm Strong lady Gaga"
        />
        <Single_hotel_post
          image="/hotel_post4.jpg"
          totalRoom="6"
          amount="721"
          guests="3"
          bed="1"
          title="Supernova I'm UchkaBnoHo"
        />
        <Single_hotel_post
          image="/hotel_post5.jpg"
          totalRoom="4"
          amount="224"
          guests="4"
          bed="2"
          title="Little nightmare ||| - Part 1"
        />
        <Single_hotel_post
          image="/hotel_post6.jpg"
          totalRoom="3"
          amount="632"
          guests="7"
          bed="5"
          title="Days Gone, Red Dead Redemption"
        />
      </div>
    </>
  );
};

export default Main_content;
