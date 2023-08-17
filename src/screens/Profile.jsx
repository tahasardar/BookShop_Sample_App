import React, { memo, useContext, useEffect, useId, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getUserData } from "../functions/getUserData";
import SearchBox from "../components/SearchBox";
import { BiBook, BiSolidBook } from "react-icons/bi";
import Loading from "../components/Loading";
import { getBooks } from "../functions/getBooks";
import { firebase } from "../Firebase";
import BookCard from "../components/BookCard";
import LogoType from "../components/LogoType";
import { BsBookmarkFill } from "react-icons/bs";
import { formatNumber } from "../functions/formatNumber";
import getNumberOfBooks from "../functions/getNumberOfBooks";
import { getUserSaves } from "../functions/getUserSaves";
import Header from "../components/Header";
function Profile() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const userId = queryParams.get("userId");
  const nav = useNavigate();
  const [userData, setUserData] = useState([]);
  const [isLoad, setIsLoad] = useState(false);
  const [searchData, setSearchData] = useState([]);
  const [mainData, setMainData] = useState([]);
  const [NumberOfBooks, setNumberOfBooks] = useState(0);
  const [NumberOfSaves, setNumberOfSaves] = useState(0);
  const [secondData, setSecondData] = useState([]);
  if (!userId) {
    nav("/");
  }
  useEffect(() => {
    getBooks(userId, setMainData, setSearchData, setSecondData);
  }, [userId]);
  useEffect(() => {
    getUserData(setUserData, userId);
    setIsLoad(true);
  }, []);
  useEffect(() => {
    document.title = userData.fullname;
  }, [userData]);
  useEffect(() => {
    if (isLoad) {
      getNumberOfBooks(setNumberOfBooks);
      getUserSaves(userData.id, setNumberOfSaves);
    }
  }, [userData]);

  if (!isLoad) {
    return <Loading isShow={true} />;
  }
  return (
    <div
      className={`flex lg:flex-row flex-col-reverse lg:items-center md:text-base text-sm`}
    >
      {/* profile details */}

      {(userData.type === "نڤیسەر" || userData.type === "وەرگێر") && (
        <div
          className={`bg-[#222] lg:fixed lg:top-0 lg:left-0 lg:bottom-0
        lg:w-[53%] m-2 rounded-2xl
        overflow-y-auto`}
        >
          <div className={`p-4 bg-black space-y-3  rounded-t-2xl`}>
            <div className={` px-4 flex items-center space-x-2 justify-end`}>
              <div>پەرتووک</div>
              <BiSolidBook size={18} />
            </div>
            <SearchBox />
          </div>
          <div className={`grid gap-3 my-2 mx-2`}>
            {mainData.map((item, index) => {
              const values = {
                title: item.title,
                img: item.img,
                id: item.id,
                author: item.author,
                genre: item.genre,
                timestamp: item.timestamp,
              };
              return <BookCard {...values} />;
            })}
          </div>
        </div>
      )}
      <div
        className={`${
          (userData.type === "نڤیسەر" || userData.type === "وەرگێر") &&
          "lg:w-1/2"
        }  bg-[#222] lg:fixed lg:top-0 lg:right-0 lg:bottom-0
        lg:w-[45%] rounded-2xl   m-2`}
      >
        <div
          className={`p-4 flex items-center bg-black rounded-full m-2 space-x-2 justify-end`}
        >
          <div className={`flex flex-col space-y-3 items-end`}>
            <div className={`md:text-lg flex items-center space-x-2 `}>
              <LogoType type={userData.type} size={18} />
              <div>{userData.fullname}</div>
            </div>
            <div className={`md:text-lg`}>
              {firebase.auth().currentUser?.email}
            </div>
          </div>
          <img
            className={`object-cover border md:w-24 md:h-24 w-16 h-16 rounded-full`}
            src={userData.img}
            alt="userPicture"
          />
        </div>
        {(userData.type === "نڤیسەر" || userData.type === "وەرگێر") && (
          <div
            className={`flex bg-black p-2 m-2 rounded-full justify-evenly items-center`}
          >
            <div
              className={`space-y-2 mx-2 p-2 rounded-full hover:bg-[#222] cursor-pointer w-full flex flex-col items-center `}
            >
              <BiSolidBook size={18} />
              <div>{formatNumber(NumberOfBooks)}</div>
            </div>
            <div className={`w-1 h-[30px] bg-white rounded-full`}></div>

            <div
              className={`space-y-2 mx-2 p-2 rounded-full hover:bg-[#222] cursor-pointer w-full flex flex-col items-center `}
            >
              <BsBookmarkFill size={18} />
              <div>{formatNumber(NumberOfSaves)}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export default memo(Profile);
