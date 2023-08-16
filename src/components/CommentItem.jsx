import React, { memo, useEffect, useState } from "react";
import { BiTime } from "react-icons/bi";
import { LuMoreHorizontal } from "react-icons/lu";
import { currentTime } from "../functions/currentTime";
import { getUserData } from "../functions/getUserData";
import LogoType from "./LogoType";
function CommentItem({ item, moreAction }) {
  const [commentUserData, setCommentUserData] = useState([]);
  const [currentTimes, setCurrentTimes] = useState("...چاڤەر");
  useEffect(() => {
    getUserData(setCommentUserData, item.userId);
  }, [item]);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTimes(currentTime(Number(item.timestamp)));
    }, 1000);
    return () => clearInterval(interval);
  }, [item]);
  return (
    <div
      className={`bg-[#121212] md:text-base text-sm w-full select-none mt-1  rounded-2xl p-2`}
    >
      <div className={`flex justify-end space-x-2`}>
        <div className={`space-y-1 justify-evenly flex flex-col text-right`}>
          <div className={`flex items-center space-x-2 justify-end`}>
            <LogoType type={commentUserData?.type} size={15} />
            <div>{commentUserData?.fullname}</div>
          </div>
          <div className={`text-right leading-7 ml-4`}>{item.msg}</div>
        </div>
        <img
          className={`w-12 h-12 rounded-full`}
          src={commentUserData?.img}
          alt=""
        />
      </div>
      <div
        className={`flex flex-row  justify-between mt-2 items-center w-full text-[12px] `}
      >
        <div className={`flex space-x-2 items-center`}>
          <BiTime size={15} />
          <div>{currentTime(Number(item.timestamp))}</div>
        </div>
        <div onClick={moreAction} className={`cursor-pointer mr-2`}>
          <LuMoreHorizontal size={20} />
        </div>
      </div>
    </div>
  );
}
export default memo(CommentItem);
