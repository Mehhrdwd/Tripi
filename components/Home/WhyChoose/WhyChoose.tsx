import SectionHeading from "@/components/Helper/SectionHeading";
import React from "react";
import WhyCHooseCard from "./WhyCHooseCard";

const WhyChoose = () => {
  return (
    <div className="pt-16 pb-24">
      {/* Section Heading */}
      <SectionHeading heading="چرا باید ما رو انتخاب کنید" />
      <div className="grid w-[80%] mx-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 items-center mt-20">
        {/* Why Choose Card */}
        <div data-aos="fade-up" data-aos-anchor-placement="top-center">
          <WhyCHooseCard image="/images/c1.svg" title="تضمین بهترین قیمت" />
        </div>
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="150"
        >
          <WhyCHooseCard image="/images/c2.svg" title="رزرو سریع و آسان" />
        </div>
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="300"
        >
          <WhyCHooseCard image="/images/c3.svg" title="پشتیبانی 24 ساعته" />
        </div>
      </div>
    </div>
  );
};

export default WhyChoose;
