import React from "react";
import { BsEnvelopePaper } from "react-icons/bs";

const Newsletter = () => {
  return (
    <div className="pt-16 pb-16 bg-black flex items-center justify-center w-full flex-col">
      <BsEnvelopePaper className="w-16 h-16 mt-20 text-white" />
      <h1 className="text-lg sm:text-xl md:text-2xl text-white font-semibold mt-10 tracking-widest">
        آغاز ماجراجویی سفر شما همین‌جاست!
      </h1>
      <p className="mt-3 text-white text-xs sm:text-sm">
        همین حالا ثبت نام کنید و از بهترین فرصت‌ها با خبر شوید
      </p>
      {/* Subscription input and buttons */}
      <div className="w-full">
        <input
          type="email"
          className="px-6 py-3.5 bg-white mt-8 w-[95%] sm:w-[80%] md:w-[60%] lg:w-[40%] block mx-auto outline-none rounded-lg [direction:ltr]"
          placeholder="Email"
        />
        <button className="px-6 py-3.5 bg-blue-900 hover:bg-blue-950 mt-3 text-white transition-all duration-200 w-[95%] sm:w-[80%] md:w-[60%] lg:w-[40%] block mx-auto outline-none rounded-lg">ثبت نام</button>
      </div>
    </div>
  );
};

export default Newsletter;
