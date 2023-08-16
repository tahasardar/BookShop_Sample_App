import { firebase } from "../Firebase";
export async function getCommentLikes(postId, commentId, child, setData) {
  const unsub = await firebase
    .firestore()
    .collection("posts")
    .doc(postId)
    .collection("comments")
    .doc(commentId)
    .collection(child)
    .onSnapshot((snap) => {
      const fetchedData = snap.docs.map((item) => {
        return { id: item.id, ...item.data() };
      });
      setData(fetchedData);
    });
  return () => unsub();
}
