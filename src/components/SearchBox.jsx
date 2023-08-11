import { LiaSearchSolid } from "react-icons/lia";
import React, { memo } from "react";
function SearchBox({ width = "50%", bg = "bg-[#111]" }) {
  return (
    <div
      className={`flex relative text-center w-[${width}]  ${bg} items-center justify-center rounded-full`}
    >
      <div className={`absolute  rounded-full p-1 right-2`}>
        <LiaSearchSolid className={`justify-center`} color="white" size={30} />
      </div>
      <div className={`flex-1 mr-[30px]`}>
        <input
          className={` text-white md:text-base text-sm  w-full  bg-transparent text-right px-4 py-2 rounded-full`}
          type="text"
          placeholder="لێگەریان"
        />
      </div>
    </div>
  );
}
export default memo(SearchBox);
