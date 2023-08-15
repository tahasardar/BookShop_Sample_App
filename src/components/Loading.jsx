import React, { memo } from "react";
import LoadingSpinner from "./LoadingSpinner";

function Loading({ isShow }) {
  return (
    <div
      className={`bg-[rgba(0,0,0,0.9)] z-10 absolute inset-0  ${
        isShow ? "flex" : "hidden"
      } justify-center items-center `}
    >
      <LoadingSpinner />
    </div>
  );
}
export default memo(Loading);
