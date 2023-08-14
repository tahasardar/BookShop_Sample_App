import { firebase } from "../Firebase";
export function logout() {
  firebase
    .auth()
    .signOut()
    .then(() => {
      alert("success");
    })
    .catch((e) => alert(e));
}
