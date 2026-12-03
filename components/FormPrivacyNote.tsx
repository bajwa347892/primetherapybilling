// The one line under the submit button on every hero and quote form. Every form has a free-text message box, so this
// line asks visitors to keep patient details out of it until a BAA is signed. Change the wording here and every form
// follows.
export const FORM_PRIVACY_NOTE = "No obligation. Please share no patient details until we sign a BAA.";

export default function FormPrivacyNote({ className = "mt-3" }: { className?: string }) {
  return <p className={`text-[13px] leading-snug text-gray-600 text-center ${className}`}>{FORM_PRIVACY_NOTE}</p>;
}
