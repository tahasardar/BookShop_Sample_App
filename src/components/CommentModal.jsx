import React, { memo, useEffect, useState } from "react";
import {
  FaRegThumbsUp,
  FaRegThumbsDown,
  FaThumbsUp,
  FaThumbsDown,
} from "react-icons/fa";
import { AiFillCloseCircle, AiFillDelete } from "react-icons/ai";
import { firebase } from "../Firebase";
import ConfirmationModal from "./ConfirmationModal";
import { getCommentLikes } from "../functions/getCommenstLikes";
function CommentModal({ item, isShow, onCloseAction, postId }) {
  const userId = firebase.auth()?.currentUser?.uid;
  const [showModal, setShowModal] = useState(false);
  const [likesData, setLikesData] = useState([]);
  const [disLikesData, setDisLikesData] = useState([]);
  const [isload, setIsload] = useState(false);
  useEffect(() => {
    async function getAll() {
      if (item) {
        await getCommentLikes(postId, item.id, "likes", setLikesData);
        await getCommentLikes(postId, item.id, "dislikes", setDisLikesData);
        setIsload(true);
      }
    }
    getAll();
  }, [item]);
  const isliked = likesData.map((e) => e.id);
  const isDisliked = disLikesData.map((e) => e.id);
  async function handleLikeOrDisLike(child) {
    const collections = firebase
      .firestore()
      .collection("posts")
      .doc(postId)
      .collection("comments")
      .doc(item.id)
      .collection(child)
      .doc(userId);
    if (isliked.includes(userId) || isDisliked.includes(userId)) {
      collections.delete();
      return;
    }
    const timestamp = Date.now().toString();
    if (!isliked.includes(userId) && !isDisliked.includes(userId)) {
      await collections.set({
        timestamp: timestamp,
      });
    }
  }
  async function handleDelete() {
    await firebase
      .firestore()
      .collection("posts")
      .doc(postId)
      .collection("comments")
      .doc(item.id)
      .delete();
    setShowModal(false);
    onCloseAction(false);
  }
  if (!isload) {
    return;
  }
  return (
    <div
      className={`fixed z-20 inset-0 ${
        isShow ? "flex" : "hidden"
      } items-center justify-center backdrop-blur-3xl`}
    >
      <ConfirmationModal
        CancleAction={setShowModal}
        YesAction={handleDelete}
        isShow={showModal}
        title={"ئەرێ تو یێ پشت راستی دێ ژیبەی؟"}
      />
      <div className={`bg-[#222]  rounded-2xl `}>
        <div onClick={() => onCloseAction(false)} className={`mx-4 mt-4`}>
          <AiFillCloseCircle size={20} />
        </div>
        <div className={`p-4  flex items-center space-x-2`}>
          {item?.userId === userId && (
            <div
              onClick={() => {
                setShowModal(true);
              }}
              className={`py-2.5  cursor-pointer flex items-center space-x-2 bg-black rounded-full px-8`}
            >
              <AiFillDelete size={18} />
            </div>
          )}

          <div
            onClick={() => handleLikeOrDisLike("dislikes")}
            className={`py-2  cursor-pointer flex items-center space-x-2 bg-black rounded-full px-6`}
          >
            {isDisliked.includes(userId) ? (
              <FaThumbsDown color="red" size={15} />
            ) : (
              <FaRegThumbsDown size={15} />
            )}
            <div>{disLikesData.length}</div>
          </div>
          <div
            onClick={() => handleLikeOrDisLike("likes")}
            className={`py-2 cursor-pointer bg-black flex items-center space-x-2 rounded-full px-6`}
          >
            {isliked.includes(userId) ? (
              <FaThumbsUp color="green" size={15} />
            ) : (
              <FaRegThumbsUp size={15} />
            )}

            <div>{likesData.length}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default memo(CommentModal);
