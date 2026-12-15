import React from "react";
import PortfolioTabs from "../components/portfolio/PortfolioTabs";
import ProfilePanel from "../components/portfolio/ProfilePanel";
import PortfolioPage from "../components/portfolio/PortfolioPage";

export default function Home() {
  return (
    <PortfolioPage
      title="Muhammad Tanveer Abbas - Web Developer"
      description="I develop innovative websites and maintainable web products for SaaS startups."
      canonicalPath="/"
    >
      <div className="portfolio-home">
        <ProfilePanel />
        <PortfolioTabs />
      </div>
    </PortfolioPage>
  );
}
