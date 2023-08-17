import React, { memo, useContext, useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import { RiSettings3Fill } from "react-icons/ri";
import { MdAccountCircle } from "react-icons/md";
import { HiLogin } from "react-icons/hi";
import { PiSignOutFill } from "react-icons/pi";
import { FaBook } from "react-icons/fa";
import { BsBookmarkFill } from "react-icons/bs";

import { BiBookAlt, BiSolidBookAdd } from "react-icons/bi";
import { FaListCheck } from "react-icons/fa6";
import { firebase } from "../Firebase";
import { logout } from "../functions/logout";
import { useNavigate } from "react-router-dom";
import { MainContext } from "../context/mainContext";
import LogoType from "./LogoType";
import getNumberOfBooks from "../functions/getNumberOfBooks";
import { formatNumber } from "../functions/formatNumber";
import { getUserSaves } from "../functions/getUserSaves";
function DrawerContainer({ setIsDrawerShow, showClose = true, ActionLogout }) {
  const nav = useNavigate();
  const [isUser, setIsUser] = useState(false);
  const { userData } = useContext(MainContext);
  const [NumberOfBooks, setNumberOfBooks] = useState(0);
  const [numberOfSaves, setNumberOfSaves] = useState(0);
  useEffect(() => {
    firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        setIsUser(true);
      } else {
        setIsUser(false);
      }
    });
  }, []);
  useEffect(() => {
    getNumberOfBooks(setNumberOfBooks);
    getUserSaves(userData?.id, setNumberOfSaves);
  }, [isUser]);
  function goToProfile() {
    nav(`/profile?userId=${userData.id}`);
  }
  return (
    <div
      onClick={() => {}}
      className={`h-full fixed select-none  right-0 translate-x-0 bg-black lg:w-[30%] md:w-[40%] transition-all w-[80%] text-center`}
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
      {isUser && userData && (
        <div className={`${showClose ? "mt-[70px]" : "mt-[10px]"} space-y-3 `}>
          <div
            onClick={goToProfile}
            className={`bg-[#111] active:scale-95 cursor-pointer mx-4 justify-end flex  rounded-full p-2`}
          >
            <div
              className={`text-right truncate overflow-hidden whitespace-nowrap mr-2 text-white  grid place-items-center`}
            >
              <div className={`space-y-2`}>
                <div className={`flex justify-end items-center space-x-2`}>
                  <LogoType type={userData.type} size={15} />
                  <div className={`md:text-base text-sm`}>
                    {userData.fullname}
                  </div>
                </div>
                <p className={`md:text-base text-sm`}>
                  {firebase.auth()?.currentUser?.email}
                </p>
              </div>
            </div>
            <img
              style={{
                width: 70,
                height: 70,
              }}
              className={` rounded-full object-cover border border-[rgba(255,255,255,0.5)]`}
              src={userData.img}
              alt="taha"
            />
          </div>
          {userData.type === "وەرگێر" || userData.type === "نڤیسەر" ? (
            <div className={`mx-4 rounded-full  bg-[#111]`}>
              <div className={`flex items-center space-x-2 p-2 justify-evenly`}>
                <div className={`items-center flex flex-col space-y-2 `}>
                  <FaBook />
                  <div className={`md:text-base text-sm`}>
                    {formatNumber(NumberOfBooks)}
                  </div>
                </div>
                <div>|</div>
                <div className={`items-center flex flex-col space-y-2 `}>
                  <BsBookmarkFill />
                  <div className={`md:text-base text-sm`}>
                    {formatNumber(numberOfSaves)}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div
              className={`p-4 mx-4 flex md:text-base text-sm justify-end items-center space-x-2 px-4 rounded-full bg-[#111]`}
            >
              <div>پەرتووکێت سەیڤکری</div>
              <BsBookmarkFill />
            </div>
          )}
          {(userData.type === "وەرگێر" || userData.type === "نڤیسەر") && (
            <div
              className={`p-4 mx-4 flex justify-end items-center space-x-2 px-4 rounded-full bg-[#111]`}
            >
              <div className={`md:text-base text-sm`}>
                بەلاڤکرنا پەرتووکە کێ
              </div>
              <BiSolidBookAdd size={20} />
            </div>
          )}
          <div
            onClick={ActionLogout}
            className={`p-4 mx-4 flex active:scale-95 justify-end items-center space-x-2 px-4 rounded-full bg-[#111]`}
          >
            <div className={`md:text-base  text-sm`}>دەرکەفتن ژ هژمارێ</div>
            <PiSignOutFill size={20} />
          </div>
          <div
            className={`p-4 mx-4 flex justify-end items-center space-x-2 px-4 rounded-full bg-[#111]`}
          >
            <div className={`md:text-base text-sm`}>رێکخستن</div>
            <RiSettings3Fill size={20} />
          </div>
        </div>
      )}
      {!isUser && (
        <div className={`${showClose ? "mt-[70px]" : "mt-[10px]"} space-y-3 `}>
          <div
            onClick={() => {
              nav("/login");
            }}
            className={`p-4 mx-4  flex active:scale-95 justify-center items-center space-x-2 px-4 rounded-full bg-[#111]`}
          >
            <div className={`md:text-base  text-sm`}>چوونە ژوور</div>
            <HiLogin size={20} />
          </div>
          <div
            onClick={() => {
              nav("/register");
            }}
            className={`p-4 mx-4 flex active:scale-95 justify-center items-center space-x-2 px-4 rounded-full bg-[#111]`}
          >
            <div className={`md:text-base  text-sm`}>دروستکرنا هژمارەکێ</div>
            <MdAccountCircle size={20} />
          </div>
        </div>
      )}
    </div>
  );
}
export default memo(DrawerContainer);
