import React, { memo, useContext, useEffect, useState } from "react";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { formatNumber } from "../functions/formatNumber";
import { firebase } from "../Firebase";
import { MainContext } from "../context/mainContext";
import { useNavigate } from "react-router-dom";
function LikeButton({ postId }) {
  const [likes, setlikes] = useState(0);
  const [likesID, setLikesID] = useState([]);
  const { userData } = useContext(MainContext);
  const [isload, setIsload] = useState(false);
  const nav = useNavigate();
  const likeCollection = firebase
    .firestore()
    .collection("posts")
    .doc(postId)
    .collection("likes");
  useEffect(() => {
    likeCollection.onSnapshot((snap) => {
      setlikes(snap.size);
      const ids = snap.docs.map((item) => {
        return item.id;
      });
      setLikesID(ids);
      setIsload(true);
    });
  }, [isload]);
  async function handleLike() {
    if (firebase.auth().currentUser) {
      if (likesID.includes(userData?.id)) {
        likeCollection.doc(userData?.id).delete();
      } else {
        const timestamp = Date.now().toString();
        likeCollection
          .doc(userData.id)
          .set({ timestamp: timestamp })
          .then(() => {})
          .catch((e) => alert(e));
      }
    } else {
      nav("/login");
    }
  }
  return (
    <div
      onClick={() => handleLike()}
      className={`flex items-center select-none cursor-pointer bg-black px-4 py-2 rounded-full space-x-2`}
    >
      <div>{formatNumber(likes)}</div>
      {firebase.auth().currentUser && likesID.includes(userData?.id) ? (
        <AiFillHeart size={20} />
      ) : (
        <AiOutlineHeart size={20} />
      )}
    </div>
  );
}
export default memo(LikeButton);
