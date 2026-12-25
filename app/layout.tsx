import type { Metadata } from "next";
import Link from "next/link";
import { profile, siteUrl } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} | Finance portfolio`, template: `%s | ${profile.name}` },
  description: profile.headline,
  openGraph: { type: "website", title: `${profile.name} | Finance portfolio`, description: profile.headline },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body>
      <header>
        <Link href="/" className="brand">{profile.name}</Link>
        <nav>
          <Link href="/#about">Profile</Link><Link href="/#quant">Projects</Link>
          <Link href="/#excel">Models</Link>
          <Link href="/calculators">Calculators</Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer><a href={`mailto:${profile.email}`}>{profile.email}</a></footer>
    </body></html>
  );
}
