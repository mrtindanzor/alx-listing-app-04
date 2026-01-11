import Image from "next/image";
import Link from "next/link";
import React from "react";
import { PropertyCardProps } from "../../interfaces";

const Card: React.FC<PropertyCardProps> = ({ image, price, name, rating }) => {
  return (
    <div className="relative border rounded-xl grid grid-rows-[auto_1fr] overflow-hidden hover:drop-shadow-md border-gray-800/10 transition duration-200 bg-white">
      <div className="relative h-50">
        <Image src={image} alt={name} fill className="size-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">
          <Link href={`/property/${name}`} className="link">
            {name}
          </Link>
        </h3>
        <div className="flex justify-between items-center">
          <p className="text-gray-600 text-sm mt-1">{rating}</p>
          <p className="text-indigo-600 font-semibold mt-2">${price}/night</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
