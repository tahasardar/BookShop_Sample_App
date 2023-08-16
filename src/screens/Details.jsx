import React, { memo, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getSpecifiecPostData } from "../functions/getSpecifiecPostData";
import Header from "../components/Header";
import { AiOutlineComment } from "react-icons/ai";
import { IoIosArrowBack } from "react-icons/io";
import { currentTime } from "../functions/currentTime";
import { firebase } from "../Firebase";
import { IoSend } from "react-icons/io5";
import CommentCard from "../components/CommentCard";
import { PostCommemt } from "../functions/PostComment";
import LikeButton from "../components/LikeButton";
import SaveButton from "../components/SaveButton";
import HandleStar from "../components/HandleStar";
import Modal from "../components/Modal";
import { isEnglishName } from "../functions/isEnglish";
import CommentModal from "../components/CommentModal";

function Details() {
  const location = useLocation();
  const nav = useNavigate();
  const questyParams = new URLSearchParams(location.search);
  const postId = questyParams.get("id");
  const [postData, setPostData] = useState([]);
  const title = "...چاڤەرێبە";
  const [msg, setMsg] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalMsg, setModalMsg] = useState("");
  const [isDrawerShow, setIsDrawerShow] = useState(false);
  useEffect(() => {
    getSpecifiecPostData(setPostData, postId);
  }, []);
  useEffect(() => {
    document.title = postData?.title || title;
  }, [postData]);
  async function handlePostComment() {
    const isVerifyEmail = firebase.auth().currentUser.emailVerified;
    if (!isVerifyEmail) {
      setModalMsg(
        "یا پێتڤیە تو ئیمیڵی خو پشت راستبکە د جهێ نامێت جیمێلی دا پاشی تو دێ شی کومێنتا بەلاڤکەی"
      );
      setShowModal(true);
      setMsg("");
      try {
        await firebase.auth().currentUser.sendEmailVerification();
      } catch (error) {}
      return;
    }
    if (isEnglishName(msg)) {
      setModalMsg("کومێنتا خو ب کوردی بنڤیسە");
      setShowModal(true);
      setMsg("");
      return;
    }
    PostCommemt(postData.id, setMsg, msg);
  }
  return (
    <div className={`h-full w-full md:text-base text-sm`}>
      <Modal isShow={showModal} onCloseAction={setShowModal} msg={modalMsg} />
      <Header
        showToggle={false}
        actionToggle={setIsDrawerShow}
        isDrawerShow={isDrawerShow}
      />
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
            <SaveButton postId={postData.id} />
            <LikeButton postId={postData.id} />
          </div>
          <div className={`bg-[#121212]  rounded-2xl p-2`}>
            <div
              className={`justify-between md:text-base text-sm text-right space-y-3`}
            >
              <div className={`flex space-x-2 justify-end items-center`}>
                <div className={``}>{postData.title}</div>
                <div className={`bg-black text-white p-2 rounded-full`}>
                  ناڤێ پەرتووکێ
                </div>
              </div>
              <div className={`flex space-x-2 justify-end items-center`}>
                <div className={``}>{postData.author}</div>
                <div className={`bg-black text-white p-2 rounded-full`}>
                  کەسێ بەلاڤکری
                </div>
              </div>
              <div className={`flex space-x-2 justify-end items-center`}>
                <div className={``}>{postData.author}</div>
                <div className={`bg-black text-white p-2 rounded-full`}>
                  خاوەنی پەرتووک
                </div>
              </div>
              <div className={`flex space-x-2 justify-end items-center`}>
                <div className={``}>{postData.genre}</div>
                <div className={`bg-black text-white p-2 rounded-full`}>
                  جۆرێ پەرتووکێ
                </div>
              </div>
              <div className={`flex space-x-2 justify-end items-center`}>
                <div className={``}>
                  {currentTime(Number(postData.timestamp))}
                </div>
                <div className={`bg-black text-white p-2 rounded-full`}>
                  دەمێ بەلاڤکرنێ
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
          <div className={`bg-[#121212] flex justify-center p-2 rounded-2xl`}>
            <HandleStar postId={postData.id} />
          </div>
        </div>
        {/* comments */}
        <div
          className={`bg-black lg:fixed lg:right-0 lg:top-[50px] 
          lg:bottom-0 overflow-y-auto rounded-3xl lg:rounded-none lg:w-[30%] lg:m-0 mx-4 p-4`}
        >
          <div
            className={`flex items-center md:text-base text-sm justify-end space-x-2`}
          >
            <div>کومێنت</div>
            <AiOutlineComment size={20} />
          </div>
          {firebase.auth().currentUser && (
            <div className={`m-3`}>
              <textarea
                onChange={(e) => setMsg(e.target.value)}
                className={`w-full focus:outline-0 p-2 text-right rounded-2xl  bg-[#121212]`}
                cols="10"
                value={msg}
                placeholder="کومێنتێ ل ڤێرە بنڤیسە"
                rows="5"
              ></textarea>
              <div className={`flex justify-end `}>
                <div
                  onClick={handlePostComment}
                  className={`inline-block cursor-pointer active:scale-95 ${
                    !msg && "pointer-events-none"
                  } py-2 px-6 bg-[#121212] rounded-full`}
                >
                  <IoSend />
                </div>
              </div>
            </div>
          )}
          <div className={`mt-2  space-y-2`}>
            {<CommentCard data={postData} />}
          </div>
        </div>
      </div>
    </div>
  );
}
export default memo(Details);
