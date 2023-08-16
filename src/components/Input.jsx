import React, { memo } from "react";

function Input({ icon, type, value, placeholder, eyeIcon, setOnChange }) {
  return (
    <div
      className={`flex items-center space-x-1 rounded-full bg-[#222] px-4 py-1`}
    >
      {icon}
      <input
        onChange={(e) => setOnChange(e.target.value)}
        type={type}
        value={value}
        className={`p-2 w-full bg-transparent`}
        placeholder={placeholder}
      />
      {eyeIcon}
    </div>
  );
}
export default memo(Input);
