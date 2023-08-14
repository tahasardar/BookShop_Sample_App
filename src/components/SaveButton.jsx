import React, { memo, useContext, useEffect, useState } from "react";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { formatNumber } from "../functions/formatNumber";
import { firebase } from "../Firebase";
import { MainContext } from "../context/mainContext";
import { useNavigate } from "react-router-dom";
function SaveButton({ postId }) {
  const [saves, setsaves] = useState(0);
  const [savesID, setsavesID] = useState([]);
  const { userData } = useContext(MainContext);
  const [isload, setIsload] = useState(false);
  const nav = useNavigate();
  const likeCollection = firebase
    .firestore()
    .collection("posts")
    .doc(postId)
    .collection("saves");
  const userCollection = firebase
    .firestore()
    .collection("users")
    .doc(userData?.id)
    .collection("saves");
  useEffect(() => {
    likeCollection.onSnapshot((snap) => {
      setsaves(snap.size);
      const ids = snap.docs.map((item) => {
        return item.id;
      });
      setsavesID(ids);
      setIsload(true);
    });
  }, [isload]);
  async function handleSave() {
    if (firebase.auth().currentUser) {
      if (savesID.includes(userData?.id)) {
        likeCollection.doc(userData?.id).delete();
        userCollection.doc(postId).delete();
      } else {
        const timestamp = Date.now().toString();
        likeCollection
          .doc(userData?.id)
          .set({ timestamp: timestamp })
          .then(() => {})
          .catch((e) => alert(e));
        userCollection
          .doc(postId)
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
      onClick={() => {
        handleSave();
      }}
      className={`flex items-center select-none cursor-pointer bg-black px-4 py-2 rounded-full space-x-2`}
    >
      {firebase.auth().currentUser && savesID.includes(userData?.id) ? (
        <BsBookmarkFill size={18} />
      ) : (
        <BsBookmark size={18} />
      )}
      <div>{formatNumber(saves)}</div>
    </div>
  );
}
export default memo(SaveButton);
