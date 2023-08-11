import React, { memo } from "react";
import { BsFillPersonFill } from "react-icons/bs";
import { BiSolidStar, BiTime, BiSolidCommentDetail } from "react-icons/bi";
import { AiFillHeart } from "react-icons/ai";
import { BsFillBookmarkCheckFill } from "react-icons/bs";
import { MdLabel } from "react-icons/md";

function BookCard() {
  const bookCover =
    "https://templates.mediamodifier.com/5dc8486ef5080d71fbaeae64/memory-lane-book-cover-template.jpg";
  return (
    <div className={`flex rounded-3xl bg-black items-center justify-between`}>
      <div
        className={` h-[90%] p-2 mx-2 rounded-full flex flex-col justify-between`}
      >
        <div
          className={`flex bg-white text-black px-2  py-0.5 rounded-full items-center space-x-1`}
        >
          <AiFillHeart size={20} />
          <div className={`md:text-base text-sm`}>999</div>
        </div>
        <div
          className={`flex bg-white text-black px-2  py-0.5 rounded-full items-center space-x-1`}
        >
          <BsFillBookmarkCheckFill size={20} />
          <div className={`md:text-base text-sm`}>999</div>
        </div>
        <div
          className={`flex bg-white text-black px-2  py-0.5  rounded-full items-center space-x-1`}
        >
          <BiSolidCommentDetail size={20} />
          <div className={`md:text-base text-sm`}>999</div>
        </div>
      </div>
      <div className={`p-2 flex justify-end space-x-2`}>
        <div className={`m-3 flex flex-col justify-between text-right`}>
          <div className={`md:text-base text-sm`}>نامەکا نهێنی</div>
          <div className={`flex justify-end items-center space-x-2`}>
            <div className={`md:text-base text-sm truncate`}>
              سوفیان گوهەرزی
            </div>
            <BsFillPersonFill size={20} />
          </div>
          <div className={`flex justify-end items-center space-x-2`}>
            <div className={`md:text-base text-sm`}>75%</div>
            <BiSolidStar color="gold" size={20} />
          </div>
          <div className={`flex justify-end items-center space-x-2`}>
            <div className={`md:text-base text-sm`}>رومان</div>
            <MdLabel color="white" size={20} />
          </div>
          <div className={`flex justify-end items-center space-x-2`}>
            <div className={`md:text-base text-sm`}>{"بەری 1 حەفتی"}</div>
            <BiTime size={18} />
          </div>
        </div>
        <div className={`m-2`}>
          <img src={bookCover} alt="" className={`w-32 h-full rounded-2xl`} />
        </div>
      </div>
    </div>
  );
}
export default memo(BookCard);
