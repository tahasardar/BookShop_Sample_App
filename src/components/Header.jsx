import React, { memo } from "react";
import SearchBox from "./SearchBox";
import { HiOutlineMenuAlt1 } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
function Header({ actionToggle, isDrawerShow, showToggle = true }) {
  const nav = useNavigate();
  return (
    <div className="bg-black px-4 py-4 md:py-2 sticky top-0 z-10">
      <div className={`flex justify-between items-center`}>
        <div onClick={() => nav("/")} className={`text-white cursor-pointer`}>
          ParezBookShop
        </div>
        <div className={`md:flex hidden w-full justify-center`}>
          <SearchBox width="80%" />
        </div>
        {showToggle && (
          <div className={`lg:hidden`}>
            <HiOutlineMenuAlt1
              className={`active:scale-90`}
              size={30}
              onClick={() => actionToggle(!isDrawerShow)}
              color="white"
            />
          </div>
        )}
      </div>
    </div>
  );
}
export default memo(Header);
