import React from "react";
import Head from "next/head";
import Navbar from "../global/Navbar";
import MobileNavbar from "../global/MobileNavbar";
import Footer from "../global/Footer";

type PageProps = {
  currentPage: string;
  meta: {
    title?: string;
    desc: string;
  };
  children?: React.ReactNode;
  hideFooter?: boolean;
};

function Page({
  currentPage,
  meta: { title, desc },
  children,
  hideFooter = false,
}: PageProps) {
  const formattedTitle =
    currentPage === "Home"
      ? "Tanveer - Web Developer"
      : `${currentPage} - Tanveer`;

  return (
    <div className="w-full mx-auto flex flex-col min-h-screen text-white">
      <div className="flex-1 w-full max-w-[1200px] mx-auto flex flex-col items-center">
        <Head>
          <title>{formattedTitle}</title>
          <meta name="title" content={formattedTitle} />
          <meta name="description" content={desc} />

          {/* Favicon */}
          <link
            rel="icon"
            type="image/svg+xml"
            href="/static/favicon/favicon.svg"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="32x32"
            href="/static/favicon/favicon-32x32.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="16x16"
            href="/static/favicon/favicon-16x16.png"
          />
          <link rel="manifest" href="/static/favicon/site.webmanifest" />
          <meta name="theme-color" content="#000a1f" />

          {/* Open Graph */}
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="Muhammad Tanveer Abbas" />
          <meta property="og:locale" content="en_US" />
          <meta
            property="og:url"
            content="https://tanveer-v2-portfolio.vercel.app/"
          />
          <meta property="og:title" content={formattedTitle} />
          <meta property="og:description" content={desc} />
          <meta
            property="og:image"
            content="https://tanveer-v2-portfolio.vercel.app/static/misc/og.png"
          />
          <meta
            property="og:image:secure_url"
            content="https://tanveer-v2-portfolio.vercel.app/static/misc/og.png"
          />
          <meta property="og:image:type" content="image/png" />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta
            property="og:image:alt"
            content="Muhammad Tanveer Abbas - Building innovative web products for SaaS startups"
          />
          <meta
            property="og:logo"
            content="https://tanveer-v2-portfolio.vercel.app/static/logos/logo_no_text.png"
          />

          {/* Twitter Card */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@m_tanveerabbas" />
          <meta name="twitter:creator" content="@m_tanveerabbas" />
          <meta
            name="twitter:url"
            content="https://tanveer-v2-portfolio.vercel.app/"
          />
          <meta name="twitter:title" content={formattedTitle} />
          <meta name="twitter:description" content={desc} />
          <meta
            name="twitter:image"
            content="https://tanveer-v2-portfolio.vercel.app/static/misc/og.png"
          />
          <meta
            name="twitter:image:alt"
            content="Muhammad Tanveer Abbas - Building innovative web products for SaaS startups"
          />


        </Head>

        <main className="w-full flex-1 p-4 sm:p-5 text-center">
          <div className="hidden sm:block z-50">
            <Navbar currentPage={currentPage} />
          </div>
          <div className="block sm:hidden z-50 -mx-5">
            <MobileNavbar />
          </div>
          {children}
        </main>
      </div>
      {!hideFooter && <Footer />}
    </div>
  );
}

export default Page;
