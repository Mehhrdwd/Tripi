import Link from "next/link";
import React from "react";
import { FaDribbble, FaFacebook, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="pt-16 pb-16">
      <div className="w-[80%] mx-auto items-start grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* 1st part */}
        <div className="space-y-5">
          <h1 className="text-lg font-bold">شرکت</h1>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            درباره ما
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            مشاغل
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            بلاگ
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            کارت هدیه
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            مجله
          </p>
        </div>
        {/* 2nd part */}
        <div className="space-y-5">
          <h1 className="text-lg font-bold">پشتیبانی</h1>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            تماس
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            اطلاعیه حقوقی
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            سیاست حفظ حریم خصوصی
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            شرایط و ظوابط
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            نقشه سایت
          </p>
        </div>
        {/* 3rd part */}
        <div className="space-y-5">
          <h1 className="text-lg font-bold">سرویس‌های دیگر</h1>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            اجاره خودرو
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            جستجوی تفریحات و فعالیت‌ها
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            فهرست تورها
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            جستجوی پرواز
          </p>
          <p className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950">
            آژانس‌های مسافرتی
          </p>
        </div>
        {/* 4th part */}
        <div>
          <h1 className="text-lg font-bold">تماس با ما</h1>
          <div className="mt-6">
            <h1 className="text-sm text-gray-600">شماره موبایل ما:</h1>
            <h1 className="text-base font-bold text-blue-950 mt-1 text-right [direction:ltr]">
              +98 912 222 222
            </h1>
          </div>
          <div className="mt-6">
            <h1 className="text-sm text-gray-600">ایمیل ما:</h1>
            <h1 className="text-base font-bold text-blue-950 mt-1 text-right [direction:ltr]">
              example@gmail.com
            </h1>
          </div>
        </div>
      </div>
      {/* Bottom Section */}
      <div className="mt-8 w-[80%] mx-auto border-t pt-8 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
        <p className="text-center md:text-right">
          کلیه حقوق این وبسایت متعلق به شرکت تریپی میباشد.(1404)
        </p>
        <div className="flex items-center mt-4 md:mt-0 space-x-4">
          <span>شبکه‌های اجتماعی: </span>
          <Link href="#" className="text-gray-500 hover:text-gray-800">
            <FaFacebook />
          </Link>
          <Link href="#" className="text-gray-500 hover:text-gray-800">
            <FaTwitter />
          </Link>
          <Link href="#" className="text-gray-500 hover:text-gray-800">
            <FaDribbble />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Footer;
