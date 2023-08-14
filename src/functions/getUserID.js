import { firebase } from "../Firebase";
export async function getUserID() {
  return new Promise((reslove) => {
    firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        reslove(user.uid);
      }
    });
  });
}
