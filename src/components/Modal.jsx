import React, { memo } from "react";
import { AiFillCloseCircle } from "react-icons/ai";
function Modal({ msg, isShow, onCloseAction }) {
  return (
    <div
      className={`bg-[rgba(0,0,0,.9)] md:text-base text-sm z-10 absolute inset-0 justify-center items-center ${
        isShow ? "flex" : "hidden"
      }`}
    >
      <div className={`bg-[#222] p-2  rounded-3xl relative`}>
        <div
          onClick={() => {
            onCloseAction(false);
          }}
          className={` inline-block  flex-row justify-between items-center`}
        >
          <AiFillCloseCircle className={`cursor-pointer`} size={25} />
        </div>
        <div
          className={`text-red-500 text-center bg-black py-2 rounded-full m-2 px-4`}
        >
          ئاریشەیەک یا هەی
        </div>
        <div className={`px-4 py-2 text-center`}>{msg}</div>
      </div>
    </div>
  );
}
export default memo(Modal);
