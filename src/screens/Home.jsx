import React, { memo, useState, useEffect } from "react";
import Header from "../components/Header";
import SearchBox from "../components/SearchBox";

import { MdReadMore } from "react-icons/md";
import { GoFilter } from "react-icons/go";
import { AiOutlineArrowUp } from "react-icons/ai";
import BookCard from "../components/BookCard";
import { firebase } from "../Firebase";
import DrawerContainer from "../components/DrawerContainer";
import Footer from "../components/Footer";
import ConfirmationModal from "../components/ConfirmationModal";
import { logout } from "../functions/logout";
function Home() {
  const [isDrawerShow, setIsDrawerShow] = useState(false);
  const year = new Date().getFullYear();
  const [searchData, setSearchData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [mainData, setMainData] = useState([]);
  const [secondData, setSecondData] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    document.title = "پارێز";
    const unsubscribe = firebase
      .firestore()
      .collection("posts")
      .orderBy("timestamp", "desc")
      .limit(25)
      .onSnapshot((snapshot) => {
        const fetchedData = snapshot.docs.map((doc) => {
          const ID = doc.id;
          const data = doc.data();
          return { id: ID, ...data };
        });
        setMainData(fetchedData);
        setSearchData(fetchedData);
        setSecondData(fetchedData);
      });
    return () => unsubscribe();
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div className={`h-full`}>
      <ConfirmationModal
        YesAction={() => {
          logout();
          setShowModal(false);
        }}
        isShow={showModal}
        CancleAction={setShowModal}
        title={"ئەرێ تو یێ پشت راستی ژ هژمارا خو بدەرکەڤی؟"}
      />
      <Header actionToggle={setIsDrawerShow} isDrawerShow={isDrawerShow} />
      <div className={`flex-1 mt-2 md:hidden grid place-items-center `}>
        <SearchBox width="80%" bg="bg-black w-[90%] p-1" />
      </div>

      <div className={`lg:flex`}>
        <div className={`w-full lg:mr-[30%]`}>
          <div className={`flex items-center justify-between m-2`}>
            <div
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
              id="top"
              className={`p-2 active:scale-90  ${
                isVisible ? "block" : "hidden"
              }  bg-black rounded-full bottom-3 lg:right-[32%] right-3 border border-white fixed  `}
            >
              <AiOutlineArrowUp size={25} />
            </div>
          </div>
          <div className={`grid gap-3 md:grid-cols-2 mx-2`}>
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
          <Footer />
        </div>
        <div className={`lg:block hidden`}>
          <DrawerContainer
            showClose={false}
            ActionLogout={() => setShowModal(true)}
            setIsDrawerShow={setIsDrawerShow}
          />
        </div>
      </div>

      {isDrawerShow && (
        <div
          style={{
            height: "100%",
          }}
          className={`fixed backdrop-blur-lg w-screen clear-both   top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20
        `}
        >
          <DrawerContainer
            ActionLogout={() => {
              setShowModal(true);
              setIsDrawerShow(false);
            }}
            setIsDrawerShow={setIsDrawerShow}
          />
        </div>
      )}
    </div>
  );
}
export default memo(Home);
