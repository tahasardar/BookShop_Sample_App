import React, { memo } from "react";
const year = new Date().getFullYear();

function Footer() {
  return (
    <footer className={`bottom-0 absolute left-0 lg:right-[30%] right-0`}>
      <div
        className={`bg-black   p-3 mt-3 md:flex items-center justify-center text-center md:space-y-0 space-y-2 md:space-x-2 md:text-base text-sm`}
      >
        <div>
          {" "}
          &copy; کوپی رایت {year} -{" "}
          <a target="_blank" href="https://instagtam.com/parezbookshop">
            پارێز
          </a>
        </div>
        <div className={`md:flex hidden`}>|</div>
        <div>
          هاتیە پروگرام کرن ژ لایێ -{" "}
          <a target="_blank" href="https://instagtam.com/taha._.sardar">
            طە سردار
          </a>
        </div>
      </div>
    </footer>
  );
}
export default memo(Footer);
