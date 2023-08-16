import React, { memo, useEffect, useLayoutEffect, useState } from "react";
import Input from "../components/Input";
import { MdEmail, MdOutlinePassword } from "react-icons/md";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { firebase } from "../Firebase";
import { ValidateEmail } from "../functions/ValidateEmail";
import LoadingSpinner from "../components/LoadingSpinner";
import Modal from "../components/Modal";
import Loading from "../components/Loading";
function Login() {
  const [isSecure, setIsSecure] = useState(true);
  const [inputType, setInputType] = useState("password");
  const [email, setEmail] = useState("");
  const [showLoading, setShowLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [msg, setMsg] = useState("");
  const nav = useNavigate();
  const [password, setPassword] = useState("");
  useEffect(() => {
    firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        nav("/");
        setShowLoading(false);
      }
    });
  }, []);
  async function onLogin() {
    setShowLoading(true);
    const auth = firebase.auth();
    if (!ValidateEmail(email)) {
      setMsg("ئیمێلەکێ دروست بدانە");
      setShowModal(true);
      setShowLoading(false);

      return;
    }
    const res = await auth.fetchSignInMethodsForEmail(email.trim());
    if (res.length > 0) {
      await auth
        .signInWithEmailAndPassword(email.trim(), password.trim())
        .catch((e) => {
          setShowLoading(false);
          if (e.code === "auth/wrong-password") {
            setMsg("پاسورد یێ خەلەتە");
            setShowModal(true);
          }
        });
    } else {
      setMsg("چ هژمار سەر ڤی ئیمێلی نینن");
      setShowModal(true);
      setShowLoading(false);
    }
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
    <div className={`md:text-base text-sm`}>
      <Loading isShow={showLoading} />
      {/* modal */}
      <Modal isShow={showModal} msg={msg} onCloseAction={setShowModal} />
      <div className={`absolute bottom-2 left-1/2 -translate-x-1/2`}>
        من چ هژمار نینن{" "}
        <span
          onClick={() => nav("/register")}
          className={`text-blue-300 text-center active:scale-95 cursor-pointer`}
        >
          تومارکرن؟
        </span>
      </div>
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 w-[90%] md:w-[75%] lg:w-[50%] -translate-y-1/2 space-y-3 text-center`}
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
            } select-none text-black cursor-pointer text-center  py-3 rounded-full`}
          >
            چوونە ژوور
          </div>
        </div>
        <div
          onClick={() => {
            nav("/change_password");
          }}
          className={`active:scale-90  cursor-pointer`}
        >
          من پاسورد یێ ژبیرکری؟
        </div>
      </div>
    </div>
  );
}
export default memo(Login);
