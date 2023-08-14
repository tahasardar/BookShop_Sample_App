import React, { memo, useEffect, useLayoutEffect, useState } from "react";
import Input from "../components/Input";
import { MdEmail, MdOutlinePassword } from "react-icons/md";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { firebase } from "../Firebase";
function Login() {
  const [isSecure, setIsSecure] = useState(true);
  const [inputType, setInputType] = useState("password");
  const [email, setEmail] = useState("");
  const nav = useNavigate();
  const [password, setPassword] = useState("");
  useEffect(() => {
    firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        nav("/");
      }
    });
  }, []);
  function onLogin() {
    const auth = firebase.auth();
    auth.fetchSignInMethodsForEmail(email.trim()).then((e) => {
      if (e.length > 0) {
        auth
          .signInWithEmailAndPassword(email.trim(), password.trim())
          .then((e) => {
            alert("you login..");
          })
          .catch((e) => {
            alert(e);
          });
      } else {
        alert("no email registered");
      }
    });
  }
  function onTogglePassword() {
    if (isSecure) {
      setIsSecure(false);
      setInputType("text");
    } else {
      setInputType("password");
      setIsSecure(true);
    }
  }
  return (
    <div
      className={`flex flex-col items-center justify-center h-screen space-y-3`}
    >
      <div className={`md:text-2xl text-lg`}>چوونە ژوور</div>
      <div className={`space-y-3`}>
        <Input
          icon={<MdEmail size={25} />}
          placeholder={"ئیمێل"}
          type={"email"}
          setOnChange={setEmail}
        />
        <Input
          icon={<MdOutlinePassword size={25} />}
          placeholder={"پەیڤا نهێنی"}
          type={inputType}
          setOnChange={setPassword}
          eyeIcon={
            isSecure ? (
              <AiFillEye
                className={`active:scale-95`}
                onClick={onTogglePassword}
                size={25}
              />
            ) : (
              <AiFillEyeInvisible
                className={`active:scale-95`}
                onClick={onTogglePassword}
                size={25}
              />
            )
          }
        />
        <div
          onClick={() => onLogin()}
          className={`bg-white active:scale-95 ${
            (!email || !password) && "pointer-events-none"
          } select-none text-black text-center  py-3 rounded-full`}
        >
          چوونە ژوور
        </div>
      </div>
      <div
        onClick={() => {
          nav("/change_password");
        }}
        className={`active:scale-90  `}
      >
        من پاسورد یێ ژبیرکری؟
      </div>
    </div>
  );
}
export default memo(Login);
