import React from "react";
import Head from "next/head";

type PortfolioPageProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
  canonicalPath?: string;
};

const SITE_URL = "https://tanveer-v2-portfolio.vercel.app";
const SOCIAL_IMAGE = `${SITE_URL}/static/misc/og.png`;
const SITE_NAME = "Muhammad Tanveer Abbas";
const TWITTER_HANDLE = "@m_tanveerabbas";
const THEME_COLOR = "#ffffff";

function PortfolioPage({
  title,
  description = "",
  children,
  canonicalPath,
}: PortfolioPageProps) {
  const canonicalUrl = `${SITE_URL}${canonicalPath || "/"}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description: description,
    url: canonicalUrl,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  return (
    <div className="portfolio-page">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="title" content={title} />
        <link rel="canonical" href={canonicalUrl} />
        <meta name="theme-color" content={THEME_COLOR} />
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
        <meta property="og:logo" content={`${SITE_URL}/static/logos/logo_no_text.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content={TWITTER_HANDLE} />
        <meta name="twitter:creator" content={TWITTER_HANDLE} />
        <meta name="twitter:url" content={canonicalUrl} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={SOCIAL_IMAGE} />
        <meta name="twitter:image:alt" content="Muhammad Tanveer Abbas - Building innovative web products for SaaS startups" />
        <meta name="robots" content="max-image-preview:large" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <main>{children}</main>
    </div>
  );
}

export default PortfolioPage;
