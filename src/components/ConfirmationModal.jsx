import React, { memo } from "react";
import { AiFillCloseCircle } from "react-icons/ai";

function ConfirmationModal({ isShow, YesAction, CancleAction, title }) {
  return (
    <div
      className={`absolute md:text-base text-sm inset-0 z-20 bg-[rgba(0,0,0,.9)]  justify-center items-center ${
        isShow ? "flex" : "hidden"
      }`}
    >
      <div className={`bg-[#222] space-y-4 p-2 rounded-2xl`}>
        <div onClick={() => CancleAction(false)}>
          <AiFillCloseCircle className={`cursor-pointer`} size={25} />
        </div>
        <div className={`px-2 text-center`}>{title}</div>
        <div className={`flex justify-evenly space-x-2 items-center `}>
          <div
            onClick={() => CancleAction(false)}
            className={`py-2 cursor-pointer rounded-full px-6 bg-red-600`}
          >
            نەخێر
          </div>
          <div
            onClick={YesAction}
            className={`py-2 cursor-pointer rounded-full px-6 bg-green-600`}
          >
            بەلێ
          </div>
        </div>
      </div>
    </div>
  );
}
export default memo(ConfirmationModal);
