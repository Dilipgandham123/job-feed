"use client";

export default function ErrorPage({ reset }) {
  return (
    <main id="feed" className="shell message-state">
      <h1>Something interrupted the feed.</h1>
      <p>Please try again. If this keeps happening, reload the page.</p>
      <button type="button" className="primary-button" onClick={reset}>Try again</button>
    </main>
  );
}
