import React from "react";
import Image from "next/image";
import PillLink from "./PillLink";
import {
  CalendarIcon,
  GitHubIcon,
  LinkedInIcon,
  NextjsIcon,
  ReactIcon,
  TailwindIcon,
  TypeScriptIcon,
  XIcon,
} from "./icons";

const X_URL = "https://x.com/m_tanveerabbas";
const GITHUB_URL = "https://github.com/muhammadtanveerabbas";
const LINKEDIN_URL = "https://www.linkedin.com/in/muhammadtanveerabbas";
const CAL_URL = "https://cal.com/muhammadtanveerabbas";

function ProfilePanel() {
  return (
    <aside className="portfolio-profile" aria-label="Profile">
      <div className="portfolio-profile-inner">
        <div className="portfolio-identity">
          <Image
            className="portfolio-avatar"
            src="/static/images/profile.jpeg"
            alt="Muhammad Tanveer Abbas profile photo"
            width={85}
            height={85}
            sizes="85px"
            loading="eager"
          />
          <div className="portfolio-identity-text">
            <h1 className="portfolio-name">Muhammad Tanveer Abbas</h1>
            <p className="portfolio-handle">
              <a href={X_URL} target="_blank" rel="noopener noreferrer">
                @m_tanveerabbas
              </a>
            </p>
          </div>
        </div>

        <div className="portfolio-hero-copy">
          <p className="portfolio-headline">
            <span className="portfolio-muted">Hey, I&apos;m Tanveer, an independent</span>{" "}
            website developer <span className="portfolio-muted">for</span> B2B businesses.
          </p>
          <p className="portfolio-supporting">
            Fast, <strong>SEO-ready</strong> websites for B2B Startups, designed and built with{" "}
            <span
              className="portfolio-stack"
              role="img"
              aria-label="Next.js, React, TypeScript and Tailwind CSS"
            >
              <NextjsIcon className="portfolio-brand-nextjs" />
              <ReactIcon className="portfolio-brand-react" />
              <TypeScriptIcon className="portfolio-brand-typescript" />
              <TailwindIcon className="portfolio-brand-tailwind" />
            </span>
            .
          </p>
        </div>

        <div className="portfolio-actions">
          <PillLink href={CAL_URL} variant="dark" external icon={<CalendarIcon />}>
            Book a Call
          </PillLink>
        </div>

        <div className="portfolio-bottom">
          <p>Have a project in mind? Let’s chat.</p>
          <nav className="portfolio-social" aria-label="Social links">
            <PillLink href={LINKEDIN_URL} variant="light" external icon={<LinkedInIcon />}>
              LinkedIn
            </PillLink>
            <PillLink href={GITHUB_URL} variant="light" external icon={<GitHubIcon />}>
              GitHub
            </PillLink>
            <PillLink href={X_URL} variant="light" external icon={<XIcon />}>
              X
            </PillLink>
          </nav>
        </div>
      </div>
    </aside>
  );
}

export default ProfilePanel;
