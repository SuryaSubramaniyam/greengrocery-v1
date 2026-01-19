import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const MainBanner = () => {
  return (
    <div className="relative">
      {/* Background Images */}
      <img
        src={assets.main_banner_bg}
        alt="banner"
        className="w-full hidden md:block"
      />
      <img
        src={assets.main_banner_bg_sm}
        alt="banner"
        className="w-full md:hidden"
      />

      {/* Overlay content */}
      <div
        className="absolute inset-0 flex flex-col items-center md:items-start justify-end md:justify-center 
        pb-24 md:pb-0 px-6 md:pl-20 lg:pl-28 bg-gradient-to-t from-black/30 to-transparent"
      >
        {/* Heading */}
        <h1
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white text-center md:text-left 
            max-w-72 md:max-w-80 lg:max-w-105 leading-snug lg:leading-tight drop-shadow-lg"
        >
          Freshness You Can Trust, Saving You Will Love!
        </h1>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row items-center gap-4 mt-6 font-medium">
          <Link
            to={"/products"}
            className="group flex items-center gap-2 px-8 md:px-10 py-3 bg-green-500 hover:bg-green-600 
                  transition rounded-full text-white shadow-lg cursor-pointer"
          >
            Shop Now
            <img
              className="md:hidden transition group-focus:translate-x-1"
              src={assets.white_arrow_icon}
              alt="arrow"
            />
          </Link>

          <Link
            to={"/products"}
            className="group hidden md:flex items-center gap-2 px-10 py-3 border-2 border-white 
                  hover:bg-white hover:text-black transition rounded-full cursor-pointer"
          >
            Explore Deals
            <img
              className="transition group-hover:translate-x-1"
              src={assets.black_arrow_icon}
              alt="arrow"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MainBanner;
