"use client";

import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import React from "react";
import { FaCalendarWeek, FaMap } from "react-icons/fa";
import { FaUserGroup } from "react-icons/fa6";

const SearchBox = () => {
  return (
    <div className="bg-white rounded-lg p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-center justify-center gap-8 mt-4 sm:mt-12 w-[95%] sm:w-[80%]">
      {/* 1st search input */}
      <div className="flex items-center space-x-6">
        <FaMap className="w-6 h-6 text-blue-600" />
        <div>
          <p className="text-lg font-medium mb-[0.2rem]">مقصد</p>
          <input
            type="text"
            placeholder="به کجا می‌خواهید بروید؟"
            className="outline-none border-none placeholder:text-gray-800"
          />
        </div>
      </div>
      {/* 2st search input */}
      <div className="flex items-center space-x-6">
        <FaCalendarWeek className="w-6 h-6 text-blue-600" />
        <div>
          <p className="text-lg font-medium mb-[0.2rem]">تاریخ شروع</p>
          <DatePicker
            calendar={persian}
            locale={persian_fa}
            style={{ borderStyle: "none", color: "#1e2939", outline: "none" }}
            placeholder="روز/ماه/سال"
          />
        </div>
      </div>
      {/* 3st search input */}
      <div className="flex items-center space-x-6">
        <FaCalendarWeek className="w-6 h-6 text-blue-600" />
        <div>
          <p className="text-lg font-medium mb-[0.2rem]">تاریخ پایان</p>
          <DatePicker
            calendar={persian}
            locale={persian_fa}
            style={{ borderStyle: "none", color: "#1e2939", outline: "none" }}
            placeholder="روز/ماه/سال"
          />
        </div>
      </div>
      {/* 4st search input */}
      <div className="flex items-center space-x-6">
        <FaUserGroup className="w-6 h-6 text-blue-600" />
        <div>
            <p className="text-lg font-medium mb-[0.2rem]">مهمان</p>
            <p className="text-base font-normal">۱ مهمان ۱ اتاق</p>
        </div>
      </div>
    </div>
  );
};

export default SearchBox;
