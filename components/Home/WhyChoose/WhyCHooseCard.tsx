import Image from "next/image";
import React from "react";

type Props = {
  image: string;
  title: string;
};

const WhyCHooseCard = ({ image, title }: Props) => {
  return (
    <div>
      <Image
        src={image}
        alt={image}
        width={70}
        height={70}
        className="mx-auto"
      />
      {/* Content */}
      <h1 className="mt-6 text-center text-gray-900 font-medium text-lg">{title}</h1>
      <p className="mt-2 text-center text-[13px] font-medium text-gray-700">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.
      </p>
    </div>
  );
};

export default WhyCHooseCard;
