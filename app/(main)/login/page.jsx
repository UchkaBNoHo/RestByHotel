"use client";

import axios from "axios";
import Image from "next/image";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { RiHotelFill } from "react-icons/ri";

const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  // console.log(data);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!data.email || !data.password) {
      return toast.error("email or password is required!");
    }

    // if (!data.email.includes("@")) {
    //   return toast.error("email is not valid!");
    // }

    try {
      const response = await axios.post(
        "http://localhost:3000/api/login",
        {
          data,
        },
        { withCredentials: true }
      );

      // console.log(response);
    } catch (error) {
      // console.log(error.response.data.error);
      return toast.error(error?.response?.data?.error);
    }
  };
  return (
    <div className="flex max-w-[1488px] h-screen">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="w-[56%] relative">
        <Image
          fill
          style={{ objectFit: "cover" }}
          src={"/hotel_post2.jpg"}
          alt="Hotel"
        />
        <div className="absolute top-8 left-6 flex gap-2 items-center">
          <RiHotelFill size={32} className="cursor-pointer" color="#fffefa" />
          <h1 className="text-2xl cursor-pointer text-[#fffefa]">Restby</h1>
        </div>
        <div className="absolute bottom-16 left-6">
          <h1 className="font-extrabold text-5xl text-white mb-3">
            Find Your Sweet Home
          </h1>
          <p className="text-gray-300 font-extralight text-[17px] w-[84%]">
            Visiting your dream property is now just a few clicks away - fast,
            easy, reliable.
          </p>
        </div>
      </div>
      <div className="w-[44%] relative flex flex-col justify-end items-center pb-16">
        <button className="absolute top-16 right-8 rounded-3xl px-6 py-2.5 text-[0.9rem] bg-[#292723] border text-white cursor-pointer hover:bg-[#fffefa] hover:text-[#292723] hover:border duration-100 ease-in">
          <a href="/register">Register</a>
        </button>
        <div className="flex flex-col gap-1.5 w-full px-24">
          <h1 className="text-3xl text-black font-extrabold">
            Welcome Back to Restby
          </h1>
          <p className="text-gray-400">Sign in your account</p>
        </div>
        {/* Form section */}
        <form className="w-full px-24">
          <div className="flex flex-col mt-7 mb-7">
            <label htmlFor="email" className="text-[14px] mb-1.5">
              Your Email
            </label>
            <input
              type="text"
              name="email"
              className="border border-gray-400 py-2.5 px-3.5 rounded-lg mb-5"
              placeholder="Email"
              value={data.email}
              onChange={(e) =>
                setData((prev) => ({
                  ...prev,
                  email: e.target.value,
                }))
              }
            />
            <label htmlFor="email" className="text-[14px] mb-1.5">
              Password
            </label>
            <input
              type="password"
              name="password"
              className="border border-gray-400 py-2.5 px-3.5 rounded-md"
              placeholder="Password"
              value={data.password}
              onChange={(e) =>
                setData((prev) => ({
                  ...prev,
                  password: e.target.value,
                }))
              }
            />
          </div>
          <button
            className="w-full py-3 bg-black cursor-pointer hover:bg-gray-800"
            onClick={handleLogin}
          >
            <span className="text-[#fffefa]">Login</span>
          </button>
        </form>
        <p className="text-[14px] text-gray-400 mt-20">
          Dont't have any account?
          <a href="/register" className="text-blue-500 text-[14px]">
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
