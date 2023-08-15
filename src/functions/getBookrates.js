import { firebase } from "../Firebase";
export async function getBookRates(postId, setRates) {
  const unsub = firebase
    .firestore()
    .collection("posts")
    .doc(postId)
    .collection("rates")
    .onSnapshot((snap) => {
      const fetchedData = snap.docs.map((e) => {
        return e.data();
      });
      let num = 0;

      fetchedData.forEach((item) => {
        num += item.number;
      });
      setRates(num / snap?.size || 0);
    });
  return () => unsub();
}
