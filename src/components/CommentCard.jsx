import React, { memo, useEffect, useState } from "react";
import { firebase } from "../Firebase";

import { getUserData } from "../functions/getUserData";
import CommentItem from "./CommentItem";
import { getPostComment } from "../functions/getPostComments";
function CommentCard({ data }) {
  const [commentData, setcommentData] = useState([]);
  const [isload, setIsload] = useState(false);
  useEffect(() => {
    const unsubscribe = firebase
      .firestore()
      .collection("posts")
      .doc(data.id)
      .collection("comments")
      .orderBy("timestamp", "desc")
      .onSnapshot((snapshot) => {
        const fetchedData = snapshot.docs.map((doc) => {
          return { id: doc.id, ...doc.data() };
        });
        setcommentData(fetchedData);
        setIsload(true);
      });
    return () => unsubscribe();
  }, [isload]);
  if (!isload) {
    return <div className={`text-center`}>...چاڤەرێبە</div>;
  }
  if (commentData.length === 0) {
    return <div className="text-center">چ کومێنت نە هاتنە دیتن</div>;
  }
  return commentData.map((item) => {
    return <CommentItem item={item} />;
  });
}
export default memo(CommentCard);
