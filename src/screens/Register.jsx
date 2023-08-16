import React, { memo, useEffect, useState } from "react";
import Input from "../components/Input";
import { BsFillPersonFill } from "react-icons/bs";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { MdEmail, MdOutlinePassword } from "react-icons/md";
import { firebase } from "../Firebase";
import { ValidateEmail } from "../functions/ValidateEmail";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal";
import Loading from "../components/Loading";
import { isEnglishName } from "../functions/isEnglish";
function Register() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("password");
  const [password, setPassword] = useState("");
  const [showLoading, setShowLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [msg, setMsg] = useState("");
  const [target, setTarget] = useState();
  const [previewImgUrl, setPreviewImgUrl] = useState(
    "https://i.ibb.co/vPHqR8d/profile-user.png"
  );
  const [isSecure, setIsSecure] = useState(true);
  const [accountType, setAccountType] = useState("");
  const disable = !password || !email || !fullname || !target;
  const nav = useNavigate();
  useEffect(() => {
    firebase.auth().onAuthStateChanged((user) => {
      user && nav("/");
    });
  }, []);
  async function handleRegister() {
    setShowLoading(true);
    if (isEnglishName(fullname)) {
      setMsg("ناڤێ خو ب کوردی بنڤیسە");
      setShowModal(true);
      setShowLoading(false);
      return;
    }
    if (fullname.length > 15) {
      setMsg("پێتڤیا ناڤ ژ 15 پیتا کێمتربیت");
      setShowModal(true);
      setShowLoading(false);
      return;
    }
    if (!ValidateEmail(email)) {
      setMsg("ئیمێلەکێ دروست بدانە");
      setShowModal(true);
      setShowLoading(false);
      return;
    }
    if (password.length < 6) {
      setMsg("نابیت پاسورد کێمتر بیت ژ 6 پیتان");
      setShowModal(true);
      setShowLoading(false);
      return;
    }
    const auth = firebase.auth();
    const userCollection = firebase.firestore().collection("users");
    const timestamp = Date.now().toString();
    const res = await auth.fetchSignInMethodsForEmail(email.trim());
    if (res.length > 0) {
      setMsg("ئەڤ ئیمێلە بەری نوکە یێ هاتیە بکارئینان");
      setShowModal(true);
      setShowLoading(false);
      return;
    }
    const finalURl = await handleImageUpload(target);
    const credential = await auth.createUserWithEmailAndPassword(
      email.trim(),
      password.trim()
    );
    const userid = credential.user.uid;
    await userCollection.doc(userid).set({
      fullname: fullname,
      type:
        accountType === "کارێ تە چیە؟"
          ? "خواندەڤان"
          : accountType
          ? accountType
          : "خواندەڤان",
      timestamp: timestamp,
      id: userid,
      img: finalURl,
    });
    await firebase.auth().currentUser.sendEmailVerification();
  }
  async function handleImageUpload(e) {
    try {
      const file = e.target.files[0];
      const fileNameParts = file.name.split(".");
      const fileExtension =
        fileNameParts[fileNameParts.length - 1].toLowerCase();

      const storageRef = firebase
        .storage()
        .ref()
        .child("userPhotos")
        .child(email);
      const imageRef = storageRef.child(`${file.name}.${fileExtension}`);
      const res = await imageRef.put(file);
      const url = await res.ref.getDownloadURL();
      return url.trim();
    } catch (error) {
      alert("An error occurred: " + error.message);
    }
  }
  function toggelPassword() {
    if (isSecure) {
      setType("text");
      setIsSecure(false);
    } else {
      setType("password");
      setIsSecure(true);
    }
  }
  return (
    <div className={``}>
      <div
        className={`md:text-xl text-lg m-0 sticky
         top-0 text-right  p-2 w-full`}
      >
        <div
          className={`flex md:text-base text-sm items-center space-x-3 justify-end`}
        >
          <div
            onClick={() => nav("/login")}
            className={`bg-[#222] hover:bg-black cursor-pointer px-6 py-2 rounded-full`}
          >
            چوونە ژوور
          </div>
        </div>
      </div>
      <div
        className={`flex flex-col md:text-base text-sm lg:mx-52 mx-4 space-y-3`}
      >
        <Loading isShow={showLoading} />
        <Modal isShow={showModal} onCloseAction={setShowModal} msg={msg} />
        <div className={`w-full flex items-center justify-center`}>
          <img
            className={`rounded-full object-cover border h-32 w-32`}
            src={previewImgUrl}
            alt=""
          />
        </div>
        <Input
          type={"text"}
          setOnChange={setFullname}
          icon={<BsFillPersonFill size={20} />}
          placeholder={"ناڤێ تە یێ دوو قولی بکوردی"}
        />
        <Input
          type={"email"}
          setOnChange={setEmail}
          icon={<MdEmail size={20} />}
          placeholder={"ئێمێل"}
        />
        <Input
          type={type}
          setOnChange={setPassword}
          eyeIcon={
            <div onClick={toggelPassword}>
              {isSecure ? (
                <AiFillEye size={20} />
              ) : (
                <AiFillEyeInvisible size={20} />
              )}
            </div>
          }
          icon={<MdOutlinePassword size={20} />}
          placeholder={"پاسوردەکی دروستبکە"}
        />
        <select
          placeholder="کارێ تە چیە"
          onChange={(e) => setAccountType(e.target.value)}
          class={`py-3 appearance-none focus:outline-0 px-4 pr-9 block w-full bg-[#222] rounded-full`}
        >
          <option selected>کارێ تە چیە؟</option>
          <option>نڤیسەر</option>
          <option>وەرگێر</option>
          <option>خواندەڤان</option>
          <option>پەرتووک فروش</option>
        </select>

        <div className={``}>
          <div class="flex items-center justify-center w-full">
            <label
              for="dropzone-file"
              class="flex flex-col items-center justify-center w-full h-32 border-2  border-dashed rounded-lg cursor-pointer  hover:bg-bray-800 bg-gray-700 hover:bg-gray-100 border-gray-600 hover:border-gray-500 "
            >
              <div class="flex flex-col items-center justify-center pt-5 pb-6">
                <svg
                  class="w-8 h-8 mb-4 text-gray-500 "
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 16"
                >
                  <path
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                  />
                </svg>
                <p class="mb-2 text-sm  text-gray-400">
                  <span class="font-semibold">وێنەکێ خو یێ چارگوشە</span> بدانە
                </p>
                <p class="text-xs  text-gray-400">
                  PNG, JPG (MAX. 1000x1000px)
                </p>
              </div>
              <input
                id="dropzone-file"
                accept="image/*"
                type="file"
                onChange={async (e) => {
                  try {
                    const file = e.target.files[0];
                    if (!file.type.startsWith("image/")) {
                      alert("only support image");
                      return;
                    }
                    setPreviewImgUrl(URL.createObjectURL(file));
                    setTarget(e);
                  } catch (error) {
                    setTarget();
                    setPreviewImgUrl(
                      "https://i.ibb.co/vPHqR8d/profile-user.png"
                    );
                  }
                }}
                class="hidden"
              />
            </label>
          </div>
        </div>
        <div
          onClick={handleRegister}
          className={`p-2 rounded-full ${
            disable && "pointer-events-none"
          } active:scale-95 cursor-pointer select-none text-black text-center bg-white `}
        >
          تومارکرن
        </div>
      </div>
    </div>
  );
}
export default memo(Register);
