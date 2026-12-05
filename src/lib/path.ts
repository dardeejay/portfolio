/** Page path without ".html", "index" or trailing slash, so it matches nav links and the sitemap. */
export const cleanPath = (pathname: string) =>
  pathname.replace(/(index)?\.html$/, "").replace(/\/$/, "") || "/";
