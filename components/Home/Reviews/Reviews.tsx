import React from "react";
import { FaStar } from "react-icons/fa";
import ReviewSlider from "./ReviewSlider";

const Reviews = () => {
  return (
    <div className="pt-20 pb-20 flex items-center justify-center flex-col bg-[#13357b]">
      {/* Text Content */}
      <div className="w-[80%] mx-auto grid items-center grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <h1 className="text-2xl font-semibold text-white ">
            مشتریان به ما چه می‌گویند؟
          </h1>
          <p className="mt-6 text-gray-200">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز.
          </p>
          {/* Ratings */}
          <div className="mt-6 flex items-center space-x-6">
            <div>
                <p className="text-2xl font-bold text-white">4.88</p>
                <p className="text-white mb-2">امتیاز کلی</p>
                <div className="flex items-center">
                    <FaStar className="text-white" />
                    <FaStar className="text-white" />
                    <FaStar className="text-white" />
                    <FaStar className="text-white" />
                    <FaStar className="text-white" />
                </div>
            </div>
          </div>
        </div>
        {/* Slider */}
        <div className="overflow-hidden">
            <ReviewSlider />
        </div>
      </div>
    </div>
  );
};

export default Reviews;
