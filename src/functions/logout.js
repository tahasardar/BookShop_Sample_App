import { firebase } from "../Firebase";
export async function logout() {
  await firebase.auth().signOut();
}
