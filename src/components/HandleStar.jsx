import React, { memo, useEffect, useState } from "react";
import { HiOutlineStar, HiStar } from "react-icons/hi";
import { IoSend } from "react-icons/io5";
import { firebase } from "../Firebase";
import { getUserID } from "../functions/getUserID";
import { useNavigate } from "react-router-dom";
function HandleStar({ postId }) {
  const [number, setnumber] = useState(0);
  const starts = Array(5).fill(false);
  const [StarsIcon, setStarsIcon] = useState(starts);
  const [userStarData, setuserStarData] = useState([]);
  const nav = useNavigate();
  //   get rates collection
  const rateCollections = firebase
    .firestore()
    .collection("posts")
    .doc(postId)
    .collection("rates");

  useEffect(() => {
    async function getStars() {
      const userId = await getUserID();
      const unsub = rateCollections
        .where("id", "==", userId)
        .onSnapshot((snap) => {
          const fetchedData = snap.docs.map((item) => item.data());
          setuserStarData(fetchedData[0]);
        });
      return () => unsub();
    }
    getStars();
  }, [userStarData]);
  useEffect(() => {
    if (userStarData) {
      for (let i = 0; i <= userStarData.number - 1; i++) {
        starts[i] = true;
      }
      setStarsIcon(starts);
    }
  }, [userStarData]);
  function HandleStar(index) {
    if (firebase.auth().currentUser) {
      if (!userStarData) {
        for (let i = 0; i <= index; i++) {
          starts[i] = true;
        }
        setStarsIcon(starts);
        setnumber(index + 1);
      }
    } else {
      nav("/login");
    }
  }
  async function PushStars() {
    if (firebase.auth().currentUser) {
      const userId = await getUserID();
      if (!userStarData) {
        firebase
          .firestore()
          .collection("posts")
          .doc(postId)
          .collection("rates")
          .doc(userId)
          .set({
            number: number,
            id: userId,
          })
          .catch((e) => alert(e));
      } else {
        alert("no");
      }
    } else {
      alert("login..");
    }
  }
  async function handleDelete() {
    const userId = await getUserID();
    await rateCollections
      .doc(userId)
      .delete()
      .catch((e) => alert(e));
    starts.map((e) => !e);
    setStarsIcon(starts);
    setnumber(0);
  }
  return (
    <div className={`space-y-3`}>
      <div className={`flex items-center space-x-2`}>
        {StarsIcon.map((item, index) => {
          if (item) {
            return (
              <HiStar
                onClick={() => HandleStar(index)}
                size={25}
                color="gold"
              />
            );
          } else {
            return (
              <HiOutlineStar
                onClick={() => HandleStar(index)}
                size={25}
                color="gold"
              />
            );
          }
        })}
      </div>

      {number > 0 && !userStarData && (
        <div
          onClick={PushStars}
          className={`bg-black cursor-pointer active:scale-90 flex justify-center p-2 rounded-full`}
        >
          <IoSend />
        </div>
      )}
      {userStarData && firebase.auth().currentUser && (
        <div
          onClick={handleDelete}
          className={`bg-black cursor-pointer active:scale-90 flex justify-center p-2 rounded-full`}
        >
          گوهورین
        </div>
      )}
    </div>
  );
}
export default memo(HandleStar);
