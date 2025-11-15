import Image from "next/image";
import { RiHotelFill } from "react-icons/ri";

const Register = () => {
  return (
    <div className="flex max-w-[1488px] h-screen">
      <div className="w-[56%] relative">
        <Image
          fill
          style={{ objectFit: "cover" }}
          src={"/hotel_post3.jpg"}
          alt="Hotel"
        />
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.5)]"></div>
        <div className="absolute top-8 left-6 flex gap-2 items-center">
          <RiHotelFill size={32} className="cursor-pointer" color="#fffefa" />
          <h1 className="text-2xl cursor-pointer text-[#fffefa]">Restby</h1>
        </div>
        <div className="absolute bottom-16 left-6">
          <h1 className="font-extrabold text-5xl text-white mb-3">
            Explore Luxury Hotels
          </h1>
          <p className="text-gray-300 font-extralight text-[17px] w-[84%]">
            Visiting your dream property is now just a few clicks away - fast,
            easy, reliable.
          </p>
        </div>
      </div>
      <div className="w-[44%] relative flex flex-col justify-end items-center pb-16">
        <button className="absolute top-16 right-8 rounded-3xl px-6 py-2.5 text-[0.9rem] bg-[#292723] border text-white cursor-pointer hover:bg-[#fffefa] hover:text-[#292723] hover:border duration-100 ease-in">
          <a href="/login">Log in</a>
        </button>
        <div className="flex flex-col gap-1.5 w-full px-24">
          <h1 className="text-3xl text-black font-extrabold">
            Welcome to Restby
          </h1>
          <p className="text-gray-400">Create your account</p>
        </div>
        {/* Form section */}
        <form className="w-full px-24">
          <div className="flex flex-col mt-7">
            <label htmlFor="fullname" className="text-[14px] mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              name="fullname"
              className="border border-gray-400 py-2.5 px-3.5 rounded-lg mb-5"
              placeholder="Full Name"
            />
            <label htmlFor="email" className="text-[14px] mb-1.5">
              Your Email
            </label>
            <input
              type="text"
              name="email"
              className="border border-gray-400 py-2.5 px-3.5 rounded-lg mb-5"
              placeholder="Email"
            />
          </div>
          <div className="flex justify-between mb-7">
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-[14px] mb-1.5">
                Password
              </label>
              <input
                type="text"
                name="password"
                className="border border-gray-400 py-2.5 px-3.5 rounded-md"
                placeholder="Password"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="confirmPassword" className="text-[14px] mb-1.5">
                Confirm Password
              </label>
              <input
                type="text"
                name="confirmPassword"
                className="border border-gray-400 py-2.5 px-3.5 rounded-md"
                placeholder="Confirm Password"
              />
            </div>
          </div>
          <button className="w-full py-3 bg-black cursor-pointer hover:bg-gray-800">
            <span className="text-[#fffefa]">Register</span>
          </button>
        </form>
        <p className="text-[14px] text-gray-400 mt-20">
          Already have an account?
          <a href="/login" className="text-blue-500 text-[14px]">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;
