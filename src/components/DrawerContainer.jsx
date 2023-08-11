import React, { memo } from "react";
import { IoClose } from "react-icons/io5";
import { RiSettings3Fill } from "react-icons/ri";
import {
  BiSolidMessageSquareEdit,
  BiBookAlt,
  BiSolidBookAdd,
} from "react-icons/bi";
import { FaListCheck } from "react-icons/fa6";
function DrawerContainer({ setIsDrawerShow, showClose = true }) {
  return (
    <div
      onClick={() => {}}
      className={`h-full fixed  right-0 translate-x-0 bg-black lg:w-[30%] md:w-[40%] transition-all w-[80%] text-center`}
    >
      {showClose && (
        <div className={`absolute top-2 bg-[#111] p-2 rounded-full right-4`}>
          <IoClose
            color="white"
            onClick={() => setIsDrawerShow(false)}
            className={`active:scale-90`}
            size={30}
          />
        </div>
      )}
      <div className={`${showClose ? "mt-[18%]" : "mt-[2%]"} space-y-3 `}>
        <div className={`bg-[#111] mx-4 justify-end flex  rounded-full p-2`}>
          <div
            className={`text-right truncate overflow-hidden whitespace-nowrap mr-2 text-white  grid place-items-center capitalize`}
          >
            <div className={`space-y-2`}>
              <div className={`flex justify-end items-center space-x-2`}>
                <BiSolidMessageSquareEdit size={20} />
                <div className={`md:text-base text-sm`}>طە سردار</div>
              </div>
              <p className={`md:text-base text-sm`}>tahamziri69@gmail.com</p>
            </div>
          </div>
          <img
            style={{
              width: 70,
              height: 70,
            }}
            className={` rounded-full border border-[rgba(255,255,255,0.5)]`}
            src="https://i.ibb.co/xFL6bkF/IMG-20230707-010405.jpg"
            alt="taha"
          />
        </div>
        <div className={`mx-4 p-2 rounded-full  bg-[#111]`}>
          <div className={`flex items-center space-x-2 p-2 justify-evenly`}>
            <div className={`items-center flex flex-col space-y-2 `}>
              <BiBookAlt />
              <div className={`md:text-base text-sm`}>100</div>
            </div>
            <div>|</div>
            <div className={`items-center flex flex-col space-y-2 `}>
              <FaListCheck />
              <div className={`md:text-base text-sm`}>100</div>
            </div>
          </div>
        </div>
        <div
          className={`p-4 mx-4 flex justify-end items-center space-x-2 px-4 rounded-full bg-[#111]`}
        >
          <div className={`md:text-base text-sm`}>بەلاڤکرنا پەرتووکە کێ</div>
          <BiSolidBookAdd size={20} />
        </div>
        <div
          className={`p-4 mx-4 flex justify-end items-center space-x-2 px-4 rounded-full bg-[#111]`}
        >
          <div className={`md:text-base text-sm`}>رێکخستن</div>
          <RiSettings3Fill size={20} />
        </div>
      </div>
    </div>
  );
}
export default memo(DrawerContainer);
