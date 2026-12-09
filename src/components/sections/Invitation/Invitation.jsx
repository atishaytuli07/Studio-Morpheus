import TextLink from "@/components/ui/TextLink";
import { CTA_HREF } from "@/content/site";
import { INVITATION } from "@/content/pages";
import "./Invitation.css";

/* The invitation at the foot of a library page (/work, /services): one
   question and the way in, centred under a hairline, before the footer.
   Statement-sized, not a section title: it closes the page quietly, and
   the footer's own call follows straight after. */
export default function Invitation() {
  return (
    <section className="inv theme-paper" aria-labelledby="inv-title">
      <p className="label inv-label">{INVITATION.label}</p>
      <h2 className="inv-title" id="inv-title">
        {INVITATION.title}
      </h2>
      <TextLink href={CTA_HREF} size="sm">
        {INVITATION.link}
      </TextLink>
    </section>
  );
}
