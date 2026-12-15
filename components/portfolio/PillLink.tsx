import React from "react";

type PillLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "dark" | "light";
  external?: boolean;
  icon?: React.ReactNode;
};

function PillLink({ href, children, variant = "dark", external = false, icon }: PillLinkProps) {
  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a
      className={`portfolio-pill portfolio-pill-${variant}`}
      href={href}
      {...externalProps}
    >
      {icon}
      {children}
    </a>
  );
}

export default PillLink;
