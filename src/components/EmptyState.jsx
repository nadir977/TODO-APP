import React from "react";
import image from "../assets/image.png";

const EmptyState = () => {
  return (
    <div className="flex flex-col justify-center items-center text-center py-10">
      <img
        src={image}
        alt="Empty"
        className="w-40 h-40 object-contain mb-4 opacity-80"
      />
      <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">
        Empty...
      </p>
    </div>
  );
};

export default EmptyState;
