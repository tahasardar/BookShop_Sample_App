import React, { useContext } from "react";
import { IoLibrary } from "react-icons/io5";
import { MdOutlineTranslate } from "react-icons/md";
import { RiEdit2Fill } from "react-icons/ri";
import { BiSolidBookReader } from "react-icons/bi";
import { MainContext } from "../context/mainContext";
export default function LogoType({ size }) {
  const { userData } = useContext(MainContext);
  switch (userData.type) {
    case "نڤیسەر":
      return <RiEdit2Fill size={size} />;
    case "وەرگێر":
      return <MdOutlineTranslate size={size} />;
    case "خواندەڤان":
      return <BiSolidBookReader size={size} />;

    case "پەرتووک فروش":
      return <IoLibrary size={size} />;
    default:
      return <div></div>;
  }
}
