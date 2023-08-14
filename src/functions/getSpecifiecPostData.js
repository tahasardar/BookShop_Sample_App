import { firebase } from "../Firebase";
export async function getSpecifiecPostData(setPostData, postId) {
  const unsubscribe = firebase
    .firestore()
    .collection("posts")
    .where("id", "==", postId)
    .onSnapshot((snap) => {
      const fetchedData = snap.docs.map((doc) => doc.data());
      setPostData(fetchedData[0]);
    });
  return () => unsubscribe();
}
