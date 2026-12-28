import React from "react";
import WorkSamples from "./WorkSamples";
import { WorkIcon } from "./icons";

function PortfolioTabs() {
  return (
    <section className="portfolio-portfolio" aria-label="Portfolio">
      <nav className="portfolio-tabs" aria-label="Portfolio views">
        <div className="portfolio-tab-controls-single" role="group" aria-label="Portfolio view">
          <a
            href="#work-samples-panel"
            className="portfolio-tab portfolio-tab-active"
            aria-current="true"
            aria-controls="work-samples-panel"
          >
            <WorkIcon />
            Work samples
          </a>
        </div>
      </nav>

      <div id="work-samples-panel">
        <WorkSamples />
      </div>
    </section>
  );
}

export default PortfolioTabs;
