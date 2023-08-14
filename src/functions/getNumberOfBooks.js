import { getUserID } from "./getUserID";
import { firebase } from "../Firebase";
export default async function getNumberOfBooks(setNumberOfBooks) {
  const userId = await getUserID();
  const unsubscribe = firebase
    .firestore()
    .collection("posts")
    .where("userId", "==", userId)
    .onSnapshot((snapshot) => {
      setNumberOfBooks(snapshot.size);
    });
  return () => unsubscribe();
}
