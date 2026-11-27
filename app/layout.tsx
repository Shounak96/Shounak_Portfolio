import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./styles.css";

export const metadata: Metadata = {
  title: { default: "Shounak Powar | AI & Software Engineer", template: "%s | Shounak Powar" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="wrap header-inner">
            <a className="wordmark" href="/">Shounak Powar</a>
            <nav aria-label="Main navigation">
              <a href="/#experience">Experience</a>
              <a href="/#projects">Projects</a>
              <a href="/#education">Education</a>
              <a href="/#contact">Contact</a>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
