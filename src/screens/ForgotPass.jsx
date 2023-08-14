import React, { memo, useState } from "react";
import Input from "../components/Input";
import { MdEmail, MdOutlinePassword } from "react-icons/md";
import { firebase } from "../Firebase";
function ForgotPass() {
  const [email, setEmail] = useState("");
  function sendLink() {
    const auth = firebase.auth();
    auth
      .fetchSignInMethodsForEmail(email.trim())
      .then((e) => {
        if (e.length > 0) {
          auth
            .sendPasswordResetEmail(email)
            .then(() => {
              alert("the link has been sent");
              setEmail("");
            })
            .catch((e) => alert(e));
        } else {
          alert("no email found");
        }
      })
      .catch((e) => alert(e));
  }
  return (
    <div
      className={`flex flex-col items-center justify-center h-screen space-y-3`}
    >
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
        />
        <div
          onClick={sendLink}
          className={`text-center ${
            !email && "pointer-events-none"
          } select-none active:scale-95 py-2 bg-white text-black rounded-full`}
        >
          هنارتن
        </div>
      </div>
    </div>
  );
}
export default memo(ForgotPass);
