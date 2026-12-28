import React from "react";
import Head from "next/head";
import {
  AUTHOR_NAME,
  SITE_NAME,
  SITE_URL,
  TWITTER_HANDLE,
} from "../../data/content/site";

type PortfolioPageProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
  canonicalPath?: string;
  noindex?: boolean;
};

const SOCIAL_IMAGE = `${SITE_URL}/static/images/og.png`;
const SOCIAL_IMAGE_ALT = `${SITE_NAME}: web developer portfolio for B2B SaaS startups`;
const THEME_COLOR = "#ffffff";

function PortfolioPage({
  title,
  description = "",
  children,
  canonicalPath,
  noindex = false,
}: PortfolioPageProps) {
  const canonicalUrl =
    !noindex && canonicalPath ? `${SITE_URL}${canonicalPath}` : undefined;

  const jsonLd = canonicalUrl
    ? {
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
      }
    : null;

  return (
    <div className="portfolio-page">
      <Head>
        <title key="title">{title}</title>
        <meta key="description" name="description" content={description} />
        <meta key="author" name="author" content={AUTHOR_NAME} />
        <meta key="publisher" name="publisher" content={AUTHOR_NAME} />
        {canonicalUrl && <link key="canonical" rel="canonical" href={canonicalUrl} />}
        <meta key="theme-color" name="theme-color" content={THEME_COLOR} />
        {noindex ? (
          <meta key="robots" name="robots" content="noindex, nofollow" />
        ) : (
          <meta key="robots" name="robots" content="max-image-preview:large" />
        )}
        <meta key="og:type" property="og:type" content="website" />
        <meta key="og:site_name" property="og:site_name" content={SITE_NAME} />
        <meta key="og:locale" property="og:locale" content="en_US" />
        {canonicalUrl && (
          <meta key="og:url" property="og:url" content={canonicalUrl} />
        )}
        <meta key="og:title" property="og:title" content={title} />
        <meta key="og:description" property="og:description" content={description} />
        <meta key="og:image" property="og:image" content={SOCIAL_IMAGE} />
        <meta key="og:image:type" property="og:image:type" content="image/png" />
        <meta key="og:image:width" property="og:image:width" content="1200" />
        <meta key="og:image:height" property="og:image:height" content="630" />
        <meta key="og:image:alt" property="og:image:alt" content={SOCIAL_IMAGE_ALT} />
        <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
        <meta key="twitter:site" name="twitter:site" content={TWITTER_HANDLE} />
        <meta key="twitter:creator" name="twitter:creator" content={TWITTER_HANDLE} />
        {canonicalUrl && (
          <meta key="twitter:url" name="twitter:url" content={canonicalUrl} />
        )}
        <meta key="twitter:title" name="twitter:title" content={title} />
        <meta
          key="twitter:description"
          name="twitter:description"
          content={description}
        />
        <meta key="twitter:image" name="twitter:image" content={SOCIAL_IMAGE} />
        <meta
          key="twitter:image:alt"
          name="twitter:image:alt"
          content={SOCIAL_IMAGE_ALT}
        />
        {jsonLd && (
          <script
            key="jsonld"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        )}
      </Head>
      <main>{children}</main>
    </div>
  );
}

export default PortfolioPage;
