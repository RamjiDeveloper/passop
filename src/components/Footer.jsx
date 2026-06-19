import React from "react";

function Footer() {
  return (
    <div className="flex flex-col justify-center items-center bg-slate-800 text-white py-4">
      <div className="logo font-bold text-2xl">
        <span className="text-green-800">&lt;</span>
        <span>Pass</span>
        <span className="text-green-800"> OP/&gt;</span>
      </div>
      <div className="flex justify-center items-center gap-1">
        <span>Created with</span>❤️ by Ram
      </div>
    </div>
  );
}

export default Footer;
