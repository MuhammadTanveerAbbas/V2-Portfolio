import React from "react";
import Head from "next/head";
import PortfolioTabs from "../components/portfolio/PortfolioTabs";
import ProfilePanel from "../components/portfolio/ProfilePanel";
import PortfolioPage from "../components/portfolio/PortfolioPage";

const SITE_URL = "https://tanveer-v2-portfolio.vercel.app";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Tanveer Abbas",
  jobTitle: "Web Developer",
  url: SITE_URL,
  sameAs: [
    "https://github.com/muhammadtanveerabbas",
    "https://www.linkedin.com/in/muhammadtanveerabbas",
    "https://x.com/m_tanveerabbas",
  ],
};

export default function Home() {
  return (
    <PortfolioPage
      title="Muhammad Tanveer Abbas - Web Developer"
      description="I develop innovative websites and maintainable web products for SaaS startups."
      canonicalPath="/"
    >
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </Head>
      <div className="portfolio-home">
        <ProfilePanel />
        <PortfolioTabs />
      </div>
    </PortfolioPage>
  );
}
