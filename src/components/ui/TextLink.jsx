import Link from "next/link";

/* A link set as type: an arrow, the words, an optional count raised after
   them, and a rule underneath. For "see more" moves (all work, the
   services); "Start a project" stays a Button, the one strong action.
   `size` is "lg" (ends a section) or "sm" (sits in a row). */
export default function TextLink({ href, count, size = "lg", className = "", children, ...rest }) {
  // a page of the site goes through the router; mail and phone do not
  const Tag = href.startsWith("/") ? Link : "a";
  return (
    <Tag href={href} className={`tlink tlink--${size} ${className}`.trim()} {...rest}>
      <svg className="tlink-arrow" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2 12h19M14 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" />
      </svg>
      <span className="tlink-text">
        {children}
        {count != null && (
          <sup className="tlink-count"> ({count})</sup>
        )}
      </span>
    </Tag>
  );
}
