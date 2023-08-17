import React, { memo, useEffect, useState } from "react";
import { BsFillPersonFill } from "react-icons/bs";
import { BiSolidStar, BiTime, BiSolidCommentDetail } from "react-icons/bi";
import { AiFillHeart } from "react-icons/ai";
import { BsFillBookmarkCheckFill } from "react-icons/bs";
import { MdLabel } from "react-icons/md";

import { firebase } from "../Firebase";
import { currentTime } from "../functions/currentTime";
import { useNavigate } from "react-router-dom";
import { getBookRates } from "../functions/getBookrates";
function BookCard({ title, author, img, id, genre, timestamp }) {
  const nav = useNavigate();
  const [comments, setcomments] = useState([]);
  const [likes, setLikes] = useState(0);
  const [saves, setSaves] = useState(0);
  const [rates, setRates] = useState(0);
  const [currentTimes, setCurrentTimes] = useState("...چاڤەرێبە");
  useEffect(() => {
    firebase
      .firestore()
      .collection("posts")
      .doc(id)
      .collection("comments")
      .onSnapshot((snapshot) => {
        setcomments(snapshot.size);
      });
    firebase
      .firestore()
      .collection("posts")
      .doc(id)
      .collection("saves")
      .onSnapshot((snapshot) => {
        setSaves(snapshot.size);
      });
    firebase
      .firestore()
      .collection("posts")
      .doc(id)
      .collection("likes")
      .onSnapshot((snapshot) => {
        setLikes(snapshot.size);
      });
    getBookRates(id, setRates);
  }, []);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTimes(currentTime(Number(timestamp)));
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div
      onClick={() => nav(`/book_details?id=${id}`)}
      className={`flex  rounded-3xl  cursor-pointer bg-black items-center justify-between`}
    >
      <div
        className={` h-[90%] p-2 mx-2 rounded-full flex flex-col justify-between`}
      >
        <div
          className={`flex bg-white text-black px-2  py-0.5 rounded-full items-center space-x-1`}
        >
          <AiFillHeart size={20} color="red" />
          <div className={`md:text-base text-sm`}>{likes}</div>
        </div>
        <div
          className={`flex bg-white text-black px-2  py-0.5 rounded-full items-center space-x-1`}
        >
          <BsFillBookmarkCheckFill size={18} />
          <div className={`md:text-base text-sm`}>{saves}</div>
        </div>
        <div
          className={`flex bg-white text-black px-2  py-0.5  rounded-full items-center space-x-1`}
        >
          <BiSolidCommentDetail size={20} />
          <div className={`md:text-base text-sm`}>{comments}</div>
        </div>
      </div>
      <div className={`p-2 flex justify-end space-x-2`}>
        <div className={`m-3 flex flex-col justify-between text-right`}>
          <div className={`md:text-base text-sm`}>{title}</div>
          <div className={`flex justify-end items-center space-x-2`}>
            <div className={`md:text-base text-sm truncate`}>{author}</div>
            <BsFillPersonFill size={20} />
          </div>
          <div className={`flex justify-end items-center space-x-2`}>
            <div className={`md:text-base text-sm`}>{rates} / 5</div>
            <BiSolidStar color="gold" size={20} />
          </div>
          <div className={`flex justify-end items-center space-x-2`}>
            <div className={`md:text-base text-sm`}>{genre}</div>
            <MdLabel color="white" size={20} />
          </div>
          <div className={`flex justify-end items-center space-x-2`}>
            <div className={`md:text-base text-sm`}>{currentTimes}</div>
            <BiTime size={18} />
          </div>
        </div>
        <div className={`m-2`}>
          <img
            src={img}
            alt=""
            className={`w-32 shadow-md border border-[#3a3a3a] h-full rounded-2xl`}
          />
        </div>
      </div>
    </div>
  );
}
export default memo(BookCard);
