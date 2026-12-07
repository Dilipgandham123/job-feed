import jobs from "../data/jobs.json";
import { createFresherFeed } from "../lib/feed.js";
import JobFeed from "../components/job-feed.jsx";

export default function Home() {
  const feed = createFresherFeed(jobs);

  return (
    <main className="shell">
      <section className="introduction" aria-labelledby="page-title">
        <div>
          <h1 id="page-title">
            Your first role
            <br />
            starts <span>here.</span>
          </h1>
          <p>
            Find a little direction for your next big step.
            <br className="desktop-break" /> Explore roles that welcome
            freshers.
          </p>
        </div>
        <div className="intro-note">
          <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
            <path
              d="M8 37h11V26h11V15h10M8 43V32m11 5V21m11 5V10m10 5V5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p>
            Everyone starts somewhere.
            <br />
            <strong>Find your somewhere.</strong>
          </p>
        </div>
      </section>
      <JobFeed feed={feed} />
    </main>
  );
}
