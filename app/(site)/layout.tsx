// Layout for the redesigned pages (everything except the blog and the admin).
// Adds the redesign's site-wide behaviour: scroll-in animations, the cursor dot, filled-field and
// phone formatting, and the .site-fx styling scope (button hover fill, field borders, heading balance).
import FieldFillState from "@/components/FieldFillState";
import PhoneFieldFormat from "@/components/PhoneFieldFormat";
import CursorFollower from "@/components/CursorFollower";
import AutoReveal from "@/components/motion/AutoReveal";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* The first screen shows straight away (no hold, for a fast first paint); blocks further down
          still play their scroll-in animations (see AutoReveal) */}
      {/* display: contents, so the page's sections still sit directly in <main> for layout and AutoReveal */}
      <div className="site-fx site-page contents">{children}</div>
      <FieldFillState />
      <PhoneFieldFormat />
      <CursorFollower />
      <AutoReveal />
    </>
  );
}
