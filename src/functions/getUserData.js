import { firebase } from "../Firebase";
import { getUserID } from "./getUserID";
export async function getUserData(setUserData) {
  const userId = await getUserID();
  const unsubscribe = firebase
    .firestore()
    .collection("users")
    .where("id", "==", userId)
    .onSnapshot((snapshot) => {
      const fetchedData = snapshot.docs.map((doc) => {
        const ID = doc.id;
        const data = doc.data();
        return { id: ID, ...data };
      });
      setUserData(fetchedData[0]);
    });
  return () => unsubscribe();
}
