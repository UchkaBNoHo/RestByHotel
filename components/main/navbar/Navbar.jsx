import Link from "next/link";
import { RiHotelFill } from "react-icons/ri";

const Navbar = () => {
  return (
    <nav className="w-full mt-2.5 bg-[#f5f4ed] m-auto flex justify-between items-center rounded-[9px] px-6">
      <div className="flex gap-2 items-center">
        <RiHotelFill size={32} className="cursor-pointer" />
        <h1 className="text-2xl cursor-pointer">Restby</h1>
      </div>
      <ul className="flex gap-6">
        <Link
          href={"#"}
          className="text-[0.9rem] font-medium py-5 border-b-2 hover:text-[#4f9c07] duration-60 ease-in"
        >
          Home
        </Link>
        <Link
          href={"#"}
          className="text-[0.9rem] font-medium py-5 hover:text-[#4f9c07] duration-60 ease-in"
        >
          About Us
        </Link>
        <Link
          href={"/hotel_search"}
          className="text-[0.9rem] font-medium py-5 hover:text-[#4f9c07] duration-60 ease-in"
        >
          Property List
        </Link>
        <Link
          href={"#"}
          className="text-[0.9rem] font-medium py-5 hover:text-[#4f9c07] duration-60 ease-in"
        >
          Contact Us
        </Link>
      </ul>
      <div className="flex justify-center items-center gap-2">
        <Link
          href={"/login"}
          className="rounded-3xl border border-[#ace17b] px-6 py-2.5 text-[0.9rem] cursor-pointer hover:bg-[#ace17b] hover:text-[#fffefa] duration-100 ease-in"
        >
          Log in
        </Link>
        <Link
          href={"/register"}
          className="rounded-3xl px-6 py-2.5 text-[0.9rem] bg-[#292723] border text-white cursor-pointer hover:bg-[#fffefa] hover:text-[#292723] hover:border duration-100 ease-in"
        >
          Register
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
