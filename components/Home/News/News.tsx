import SectionHeading from "@/components/Helper/SectionHeading";
import React from "react";
import NewsCard from "./NewsCard";

const News = () => {
  return (
    <div className="pt-16 pb-16">
      {/* Sectin Heading */}
      <SectionHeading heading="سفرهای هیجان انگیز برای شما" />
      <div className="w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 mt-20 items-center">
        <div
          data-aos="fade-left"
          data-aos-anchor-placement="top-center"
          data-aos-delay="100"
        >
          <NewsCard
            image="/images/n1.jpg"
            title="10 جای دیدنی که نباید از دست بدهید در استرالیا"
            date="15 خرداد 1404"
          />
        </div>
        <div
          data-aos="fade-left"
          data-aos-anchor-placement="top-center"
          data-aos-delay="200"
        >
          <NewsCard
            image="/images/n2.jpg"
            title="10 جای دیدنی که نباید از دست بدهید در بنگلادش"
            date="25 خرداد 1404"
          />
        </div>
        <div
          data-aos="fade-left"
          data-aos-anchor-placement="top-center"
          data-aos-delay="300"
        >
          <NewsCard
            image="/images/n3.jpg"
            title="10 جای دیدنی که نباید از دست بدهید در هند"
            date="22 تیر 1404"
          />
        </div>
        <div
          data-aos="fade-left"
          data-aos-anchor-placement="top-center"
          data-aos-delay="400"
        >
          <NewsCard
            image="/images/n4.jpg"
            title="10 جای دیدنی که نباید از دست بدهید در نیوزلند"
            date="15 تیر 1404"
          />
        </div>
      </div>
    </div>
  );
};

export default News;
