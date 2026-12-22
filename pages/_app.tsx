import "../styles/main.css";
import "../styles/portfolio.css";
import "lenis/dist/lenis.css";

import { AppProps } from "next/app";
import { Be_Vietnam_Pro, DM_Mono } from "next/font/google";
import SmoothScroll from "../components/portfolio/SmoothScroll";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-be-vietnam",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-dm-mono",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <SmoothScroll />
      <div className={`${beVietnamPro.variable} ${dmMono.variable}`}>
        <Component {...pageProps} />
      </div>
    </>
  );
}
