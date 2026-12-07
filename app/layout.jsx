import "./globals.css";
import localFont from "next/font/local";

const publicSans = localFont({
  src: "./fonts/PublicSans-Variable.woff2",
  variable: "--font-body",
  display: "swap",
  weight: "100 900",
  fallback: ["Arial", "sans-serif"],
});

const barlowCondensed = localFont({
  src: "./fonts/BarlowCondensed-600.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "600",
  fallback: ["Arial Narrow", "Arial", "sans-serif"],
});

export const metadata = {
  title: "Pehla Kadam — Your first role starts here",
  description: "Explore a fictional fresher job feed. Find entry-level roles by city and title, with the newest posts first.",
  icons: { icon: "/favicon.svg" },
};

export const viewport = { themeColor: "#f1d54a" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${publicSans.variable} ${barlowCondensed.variable}`}>
      <body>
        {/*
          THESIS: A career-centre directory makes the first job search approachable.
          OWN-WORLD: Graphite and white with noticeboard yellow; Barlow Condensed headlines and Public Sans controls; open ruled rows.
          STORY: Recognize the fictional fresher feed, filter by city and role, inspect listings.
          FIRST VIEWPORT: Masthead, heading, filters, then a feed and explanatory rail; stacked on phones.
          FORM: Career-centre directory, grounded direction 7, seed 435cb65b. No catalog boards were available.
          FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
        */}
        <a className="skip-link" href="#feed">Skip to job feed</a>
        <header className="site-header">
          <div className="shell masthead">
            <a className="brand" href="/" aria-label="Pehla Kadam home">
              <img src="/favicon.svg" width="38" height="38" alt="" />
              <span>Pehla Kadam<span className="brand-caption">Small steps. New beginnings.</span></span>
            </a>
            <span className="demo-label">A fictional job board</span>
          </div>
        </header>
        {children}
        <footer className="shell footer">
          <span>Pehla Kadam <span aria-hidden="true">/</span> The first step.</span>
          <span>Fictional opportunities. Real practice.</span>
        </footer>
      </body>
    </html>
  );
}
