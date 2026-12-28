import React from "react";
import PortfolioPage from "../components/portfolio/PortfolioPage";
import PillLink from "../components/portfolio/PillLink";

function Page404() {
  return (
    <PortfolioPage
      title="404 - Page Not Found"
      description="This page doesn't exist."
      noindex
    >
      <div className="portfolio-404">
        <span className="portfolio-404-code">404</span>
        <h1 className="portfolio-404-headline">Page not found</h1>
        <p className="portfolio-404-sub">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="portfolio-404-action">
          <PillLink href="/" variant="dark">
            Back to Home
          </PillLink>
        </div>
      </div>
    </PortfolioPage>
  );
}

export default Page404;
