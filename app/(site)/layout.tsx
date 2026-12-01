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
      {/* Holds the page content until the scroll-in animations are ready (see AutoReveal and globals.css).
          Runs only when a redesigned page is the first page loaded; the blog and admin never set it. */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('anim-boot')" }} />
      {/* display: contents, so the page's sections still sit directly in <main> for layout and AutoReveal */}
      <div className="site-fx site-page contents">{children}</div>
      <FieldFillState />
      <PhoneFieldFormat />
      <CursorFollower />
      <AutoReveal />
    </>
  );
}
