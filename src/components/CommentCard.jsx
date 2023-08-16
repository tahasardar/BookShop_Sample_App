import React, { memo, useEffect, useState } from "react";
import { firebase } from "../Firebase";

import { getUserData } from "../functions/getUserData";
import CommentItem from "./CommentItem";
import { getPostComment } from "../functions/getPostComments";
import CommentModal from "./CommentModal";
import { useNavigate } from "react-router-dom";
function CommentCard({ data }) {
  const [commentData, setcommentData] = useState([]);
  const [isload, setIsload] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [cItem, setCItem] = useState();
  const nav = useNavigate();
  // useEffect(() => {
  //   if (!showModal) {
  //     setCItem([]);
  //   }
  // }, [showModal]);
  useEffect(() => {
    async function getCommentsReady() {
      const unsubscribe = await firebase
        .firestore()
        .collection("posts")
        .doc(data.id)
        .collection("comments")
        .limit(5)
        .orderBy("timestamp", "desc")
        .onSnapshot((snapshot) => {
          const fetchedData = snapshot.docs.map((doc) => {
            return { id: doc.id, ...doc.data() };
          });
          setcommentData(fetchedData);
          setIsload(true);
        });
      return () => unsubscribe();
    }
    getCommentsReady();
  }, [isload]);
  if (!isload) {
    return <div className={`text-center`}>...چاڤەرێبە</div>;
  }
  if (commentData.length === 0) {
    return <div className="text-center">چ کومێنت نە هاتنە دیتن</div>;
  }
  return commentData.map((item) => {
    return (
      <div>
        <CommentItem
          moreAction={() => {
            if (firebase.auth().currentUser) {
              setCItem(item);
              setShowModal(true);
            } else {
              nav("/login");
            }
          }}
          item={item}
        />
        <CommentModal
          onCloseAction={setShowModal}
          isShow={showModal}
          item={cItem}
          postId={data.id}
        />
      </div>
    );
  });
}
export default memo(CommentCard);
