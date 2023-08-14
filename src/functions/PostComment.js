import { getUserID } from "./getUserID";
import { firebase } from "../Firebase";
export async function PostCommemt(postId, setMsg, msg) {
  const userId = await getUserID();
  const timestamp = Date.now().toString();
  await firebase
    .firestore()
    .collection("posts")
    .doc(postId)
    .collection("comments")
    .add({
      userId: userId,
      timestamp: timestamp,
      msg: msg,
    })
    .then(() => {
      setMsg("");
    })
    .catch((e) => alert(e));
}
