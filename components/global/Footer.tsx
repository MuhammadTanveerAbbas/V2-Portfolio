import React from "react";

function Footer() {
  return (
    <footer className="flex flex-col w-screen px-5 py-10 border-t border-white/5" style={{ background: "#000a1f" }}>
      <div className="max-w-4xl w-full m-auto mt-8 pt-8 sm:mt-4 sm:pt-4 text-center">
        <p className="flex flex-col items-center justify-center">
          <div className="inline-flex items-center uppercase text-xs font-bold tracking-widest text-white/40">
            Made with{" "}
            <div className="space-x-2 inline-flex items-center -mt-1 ml-3">
              <span>
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                  width="26"
                  title="React"
                  alt="React"
                />
                <span className="sr-only">React</span>
              </span>
              <span>
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original-wordmark.svg"
                  width="40"
                  className="invert"
                  title="NextJS"
                  alt="NextJS"
                />
                <span className="sr-only">NextJS</span>
              </span>
            </div>
          </div>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
