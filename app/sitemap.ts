import { siteUrl } from "@/data/profile";
import { projects } from "@/data/projects";
export default function sitemap() {
  return ["", "/calculators", ...projects.map(p => `/projects/${p.slug}`)].map(path => ({ url: siteUrl + path }));
}
