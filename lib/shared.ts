import { createGetUrl } from "fumadocs-core/source";

export const appName = "turkey";
export const docsRoute = "/docs";
export const docsImageRoute = "/og/docs";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const siteUrl = `https://xoifaii.github.io${basePath}`;

// the library, linked from the navbar
export const libraryUrl = "https://github.com/XoifaiI/turkey";

// this site, for the "Open in GitHub" link on each page
export const gitConfig = {
  user: "XoifaiI",
  repo: "turkey-docs",
  branch: "main",
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, "image.png"];

  return { segments, url: getImageUrl(segments, page.locale) };
}
