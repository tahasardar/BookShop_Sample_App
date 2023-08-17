import { firebase } from "../Firebase";
export function getBooks(
  userId = null,
  setMainData,
  setSearchData,
  setSecondData
) {
  const bookCollections = firebase
    .firestore()
    .collection("posts")
    .orderBy("timestamp", "desc");
  if (userId !== null) {
    const unsubscribe = bookCollections
      .where("userId", "==", userId)
      .onSnapshot((snapshot) => {
        const fetchedData = snapshot.docs.map((doc) => {
          const ID = doc.id;
          const data = doc.data();
          return { id: ID, ...data };
        });
        setMainData(fetchedData);
        setSearchData(fetchedData);
        setSecondData(fetchedData);
      });
    return () => unsubscribe();
  } else {
    const unsubscribe = bookCollections.limit(25).onSnapshot((snapshot) => {
      const fetchedData = snapshot.docs.map((doc) => {
        const ID = doc.id;
        const data = doc.data();
        return { id: ID, ...data };
      });
      setMainData(fetchedData);
      setSearchData(fetchedData);
      setSecondData(fetchedData);
    });
    return () => unsubscribe();
  }
}
