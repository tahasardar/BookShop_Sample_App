import { firebase } from "../Firebase";
export async function getUserData(setUserData, userId) {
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
