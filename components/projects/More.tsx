import React from "react";

function More() {
  return (
    <p className="py-20 text-sm italic text-white/50">
      I've got even more on{" "}
      <a
        className="text-[#00c7ff] underline hover:text-[#009ac5] transition-colors"
        href="https://github.com/MuhammadTanveerAbbas"
        target="_blank"
        rel="noopener noreferrer"
      >
        my GitHub
      </a>
      !
    </p>
  );
}

export default More;
