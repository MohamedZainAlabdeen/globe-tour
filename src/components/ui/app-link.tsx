import type { ComponentProps } from "react";
import { Link } from "react-router";

type AppLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

/** Picks router Link, external anchor or in-page anchor based on href. */
export function AppLink({ href, ...props }: AppLinkProps) {
  if (href.startsWith("/")) return <Link to={href} {...props} />;

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
    );
  }

  return <a href={href} {...props} />;
}
