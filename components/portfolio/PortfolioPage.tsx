import React from "react";
import Head from "next/head";

type PortfolioPageProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
  canonicalPath?: string;
};

const SITE_URL = "https://tanveer-v2-portfolio.netlify.app";
const SOCIAL_IMAGE = `${SITE_URL}/static/misc/og.png`;
const SITE_NAME = "Muhammad Tanveer Abbas";

function PortfolioPage({
  title,
  description = "",
  children,
  canonicalPath,
}: PortfolioPageProps) {
  const canonicalUrl = `${SITE_URL}${canonicalPath || "/"}`;

  return (
    <div className="portfolio-page">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="title" content={title} />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="icon" type="image/png" sizes="32x32" href="/static/favicon/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/static/favicon/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/static/favicon/apple-touch-icon.png" />
        <link rel="manifest" href="/static/favicon/site.webmanifest" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content="en_US" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={SOCIAL_IMAGE} />
        <meta property="og:image:secure_url" content={SOCIAL_IMAGE} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Muhammad Tanveer Abbas - Building innovative web products for SaaS startups" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={canonicalUrl} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={SOCIAL_IMAGE} />
        <meta name="twitter:image:alt" content="Muhammad Tanveer Abbas - Building innovative web products for SaaS startups" />
        <meta name="robots" content="max-image-preview:large" />
      </Head>
      <main>{children}</main>
    </div>
  );
}

export default PortfolioPage;
