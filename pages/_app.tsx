import "tailwindcss/index.css";
import "../styles/main.css";
import "../styles/portfolio.css";
import "lenis/dist/lenis.css";

import { AppProps } from "next/app";
import SmoothScroll from "../components/portfolio/SmoothScroll";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <SmoothScroll />
      <Component {...pageProps} />
    </>
  );
}
