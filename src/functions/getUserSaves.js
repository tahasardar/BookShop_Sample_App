import { firebase } from "../Firebase";
export async function getUserSaves(userId, setSavesSize) {
  const unsub = firebase
    .firestore()
    .collection("users")
    .doc(userId)
    .collection("saves")
    .onSnapshot((snap) => {
      setSavesSize(snap?.size || 0);
    });
  return () => unsub();
}
