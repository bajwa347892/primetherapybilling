// Blog admin (Publish Blog): never indexed. /admin is also disallowed in app/robots.ts.
export const metadata = {
  title: "Blog Admin",
  robots: { index: false, follow: false },
};

export default function BlogAdminLayout({ children }) {
  return children;
}
