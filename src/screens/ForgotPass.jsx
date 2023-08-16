import React, { memo, useState } from "react";
import Input from "../components/Input";
import { MdEmail, MdOutlinePassword } from "react-icons/md";
import { firebase } from "../Firebase";
import Loading from "../components/Loading";
import Modal from "../components/Modal";
import { ValidateEmail } from "../functions/ValidateEmail";
function ForgotPass() {
  const [email, setEmail] = useState("");
  const [showLoading, setShowLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [msg, setMsg] = useState("");
  async function sendLink() {
    setShowLoading(true);
    if (!ValidateEmail(email)) {
      setMsg("ئیمێلەکێ درست بدانە");
      setShowModal(true);
      setShowLoading(false);
      return;
    }
    try {
      const auth = firebase.auth();
      const res = await auth.fetchSignInMethodsForEmail(email.trim());
      if (res.length > 0) {
        await auth.sendPasswordResetEmail(email);
        setEmail("");
        setShowLoading(false);
        alert("سەرکەڤتیانە لینک هاتە هنارتن");
      } else {
        setMsg("چ هژمار ل سەر ڤی ئیمێلی نینن");
        setShowModal(true);
        setShowLoading(false);
      }
    } catch (error) {
      setShowLoading(false);
      setMsg(error);
      setShowModal(true);
    }
  }
  return (
    <div
      className={`flex flex-col md:mx-60 mx-4 justify-center h-screen space-y-3`}
    >
      <Loading isShow={showLoading} />
      <Modal isShow={showModal} msg={msg} onCloseAction={setShowModal} />
      <div className={`text-center mx-4 inline-block my-4`}>
        بەرێز کا هژمارا تە لسەر چ ئیـمێلە وی ئیمێلی بدانە دێ لینکێ گوهارتنا
        پاسوردی بو تە هێتە هنارتی
      </div>
      <div className={` space-y-3`}>
        <Input
          type={"email"}
          icon={<MdEmail size={25} />}
          placeholder={"ئیمێلێ خو بدانە"}
          setOnChange={setEmail}
          value={email}
        />
        <div
          onClick={sendLink}
          className={`text-center ${
            !email && "pointer-events-none"
          } select-none active:scale-95 cursor-pointer py-2 bg-white text-black rounded-full`}
        >
          هنارتن
        </div>
      </div>
    </div>
  );
}
export default memo(ForgotPass);
