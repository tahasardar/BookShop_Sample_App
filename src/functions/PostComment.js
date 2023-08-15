import { getUserID } from "./getUserID";
import { firebase } from "../Firebase";
export async function PostCommemt(postId, setMsg, msg) {
  const userId = await getUserID();
  const timestamp = Date.now().toString();
  const isVerifyEmail = firebase.auth().currentUser.emailVerified;
  if (isVerifyEmail) {
    await firebase
      .firestore()
      .collection("posts")
      .doc(postId)
      .collection("comments")
      .add({
        userId: userId,
        timestamp: timestamp,
        msg: msg,
      });

    setMsg("");
  } else {
    setMsg("");
    alert("You must verify your email address");
    try {
      await firebase.auth().currentUser.sendEmailVerification();
    } catch (error) {}
  }
}
