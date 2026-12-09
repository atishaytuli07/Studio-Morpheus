import Link from "next/link";

import { ArrowSwap } from "./Icons";

/* The site's one button: a chip with its label and the blue arrow square,
   the arrow swapping on hover. `light` on navy grounds, `dark` on bone.
   Any extra props (aria-*, tabIndex, onClick…) go straight to the link.
   A page of the site goes through Next's Link: it changes client-side,
   with the page transition. */
export default function Button({ href, variant = "light", className = "", children, ...rest }) {
  const Tag = href.startsWith("/") ? Link : "a";
  return (
    <Tag href={href} className={`button button--${variant} ${className}`.trim()} {...rest}>
      {children}
      <ArrowSwap />
    </Tag>
  );
}
