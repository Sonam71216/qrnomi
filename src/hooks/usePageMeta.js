import { useEffect } from "react";
import faviconUrl from "../assets/images/favicon.svg";

const upsertMeta = (attr, key, content) => {
  if (!content) return;
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
};

const upsertLink = (rel, href) => {
  if (!href) return;
  let link = document.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", rel);
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
};

const usePageMeta = ({
  title,
  description,
  canonicalPath,
  ogTitle,
  ogDescription,
  noIndex = false,
  icon = faviconUrl
}) => {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", ogTitle || title);
    upsertMeta("property", "og:description", ogDescription || description);
    upsertMeta("name", "robots", noIndex ? "noindex, nofollow" : "index, follow");

    if (canonicalPath) {
      const origin = window.location.origin;
      const normalized = canonicalPath.startsWith("/")
        ? canonicalPath
        : `/${canonicalPath}`;
      upsertLink("canonical", `${origin}${normalized}`);
    }

    upsertLink("icon", icon);
  }, [title, description, canonicalPath, ogTitle, ogDescription, noIndex, icon]);
};

export default usePageMeta;
