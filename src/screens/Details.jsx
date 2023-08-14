import React, { memo, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getSpecifiecPostData } from "../functions/getSpecifiecPostData";
import Header from "../components/Header";
import { AiOutlineComment } from "react-icons/ai";
import { IoIosArrowBack } from "react-icons/io";
import { currentTime } from "../functions/currentTime";
import { AiFillHeart } from "react-icons/ai";
import { BsBookmarkFill } from "react-icons/bs";
import { BiTime } from "react-icons/bi";
import { LuMoreHorizontal } from "react-icons/lu";

function Details() {
  const location = useLocation();
  const nav = useNavigate();
  const questyParams = new URLSearchParams(location.search);
  const postId = questyParams.get("id");
  const [postData, setPostData] = useState([]);
  const [title, settitle] = useState("...چاڤەرێبە");
  const [isDrawerShow, setIsDrawerShow] = useState(false);

  useEffect(() => {
    getSpecifiecPostData(setPostData, postId);
  }, []);
  useEffect(() => {
    document.title = postData?.title || title;
  }, [postData]);
  return (
    <div className={`h-full w-full `}>
      <Header actionToggle={setIsDrawerShow} isDrawerShow={isDrawerShow} />
      <div className={` lg:space-y-0 space-y-3   w-full my-4`}>
        <div
          className={`bg-black rounded-3xl space-y-4 mx-4 p-4 lg:w-[65%]  h-full`}
        >
          <div
            className={`flex  md:text-base text-sm items-center space-x-2 justify-end`}
          >
            <div className={`truncate`}>{postData.title}</div>
            <IoIosArrowBack />
            <div
              onClick={() => nav("/")}
              className={`hover:text-gray-300 cursor-pointer`}
            >
              دەستپێک
            </div>
          </div>
          {/* book cover */}
          <div className={`bg-[#121212] flex justify-center rounded-2xl p-2`}>
            <img
              onClick={() => window.open(postData.img, "_blank")}
              src={postData.img}
              className={`h-full cursor-pointer md:w-[40%]   w-full rounded-2xl`}
            />
          </div>
          <div
            className={`bg-[#121212] md:text-base text-sm  justify-between items-center flex   rounded-full px-4 py-2`}
          >
            <div
              className={`flex items-center bg-black px-4 py-2 rounded-full space-x-2`}
            >
              <BsBookmarkFill size={15} />
              <div>111</div>
            </div>
            <div
              className={`flex items-center bg-black px-4 py-2 rounded-full space-x-2`}
            >
              <div>111</div>
              <AiFillHeart size={20} />
            </div>
          </div>
          <div className={`bg-[#121212]  rounded-2xl p-2`}>
            <div
              className={`justify-between md:text-base text-sm text-right space-y-3`}
            >
              <div className={`flex space-x-2 justify-end items-center`}>
                <div className={``}>{postData.title}</div>
                <div className={`bg-black text-white p-2 rounded-full`}>
                  : ناڤێ پەرتووکێ
                </div>
              </div>
              <div className={`flex space-x-2 justify-end items-center`}>
                <div className={``}>{postData.author}</div>
                <div className={`bg-black text-white p-2 rounded-full`}>
                  : کەسێ بەلاڤکری
                </div>
              </div>
              <div className={`flex space-x-2 justify-end items-center`}>
                <div className={``}>{postData.author}</div>
                <div className={`bg-black text-white p-2 rounded-full`}>
                  : خاوەنی پەرتووک
                </div>
              </div>
              <div className={`flex space-x-2 justify-end items-center`}>
                <div className={``}>{postData.genre}</div>
                <div className={`bg-black text-white p-2 rounded-full`}>
                  : جۆرێ پەرتووکێ
                </div>
              </div>
              <div className={`flex space-x-2 justify-end items-center`}>
                <div className={``}>
                  {currentTime(Number(postData.timestamp))}
                </div>
                <div className={`bg-black text-white p-2 rounded-full`}>
                  : دەمێ بەلاڤکرنێ
                </div>
              </div>
            </div>
          </div>
          <div
            className={`bg-[#121212] md:text-base text-sm  justify-center items-center flex flex-col  rounded-2xl p-2`}
          >
            <div className={`bg-black py-2 px-4 rounded-full`}>
              دەربارەی پەرتوکێ
            </div>
            <div className={`text-center p-2 leading-7`}>{postData.desc}</div>
          </div>
        </div>
        {/* comments */}
        <div
          className={`bg-black lg:fixed lg:right-0 lg:top-[50px] 
          lg:bottom-0 overflow-y-scroll rounded-3xl lg:rounded-none lg:w-[30%] lg:m-0 mx-4 p-4`}
        >
          <div
            className={`flex items-center md:text-base text-sm justify-end space-x-2`}
          >
            <div>کومێنت</div>
            <AiOutlineComment size={20} />
          </div>
          <div className={`mt-3  space-y-2`}>
            {Array(20)
              .fill(0)
              .map((i) => {
                return (
                  <div
                    className={`bg-[#121212] md:text-base text-sm w-full   rounded-2xl p-2`}
                  >
                    <div className={`flex justify-end space-x-2`}>
                      <div
                        className={`space-y-1 justify-evenly flex flex-col text-right`}
                      >
                        <div>طە سردار</div>
                        <div className={`text-right leading-7`}>
                          دەست خوش بو ڤێ پەرتووکێ
                        </div>
                      </div>
                      <img
                        className={`w-16 h-16 rounded-full`}
                        src={"https://i.ibb.co/xFL6bkF/IMG-20230707-010405.jpg"}
                        alt=""
                      />
                    </div>
                    <div
                      className={`flex flex-row  justify-between mt-2 items-center w-full text-[12px] `}
                    >
                      <div className={`flex space-x-2 items-center`}>
                        <BiTime size={15} />
                        <div>بەری ٢٠ روژا</div>
                      </div>
                      <div className={`cursor-pointer mr-2`}>
                        <LuMoreHorizontal size={20} />
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
export default memo(Details);
