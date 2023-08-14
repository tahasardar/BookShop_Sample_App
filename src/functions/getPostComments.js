import { firebase } from "../Firebase";

export async function getPostComment(setcommentData, postId) {
  const unsubscribe = firebase
    .firestore()
    .collection("posts")
    .doc(postId)
    .collection("comments")
    .limit(5)
    .orderBy("timestamp", "desc")
    .onSnapshot((snapshot) => {
      const fetchedData = snapshot.docs.map((doc) => {
        return { id: doc.id, ...doc.data() };
      });
      setcommentData(fetchedData);
    });
  return () => unsubscribe();
}
