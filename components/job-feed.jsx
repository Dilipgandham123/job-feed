"use client";

import { useEffect, useRef, useState } from "react";
import { filterJobs, normalizeCity } from "../lib/feed.js";

const popularRoles = ["Developer", "Analyst", "Designer", "Intern"];
const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

function LocationIcon() {
  return <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
}

function JobRow({ job }) {
  const initials = job.company.split(/\s+/).map((part) => part[0]).slice(0, 2).join("");
  const safeUrl = /^https?:\/\//i.test(job.url) ? job.url : null;
  return (
    <details className="job">
      <summary>
        <span className="company-mark" aria-hidden="true">{initials}</span>
        <span className="job-content">
          <span className="company-name">{job.company}</span>
          <span className="job-title">{job.title}</span>
          <span className="job-meta">
            <span className="location"><LocationIcon />{job.city}</span>
            <span className="experience">{job.experience}</span>
          </span>
          <time className="job-date" dateTime={job.posted_on}>Posted {dateFormat.format(new Date(`${job.posted_on}T00:00:00Z`))}</time>
        </span>
        <span className="expand-icon" aria-hidden="true">+</span>
      </summary>
      <div className="job-detail">
        <p>Sample listing {job.id}. Experience requirement: {job.experience}.</p>
        <p>This is fictional task data. The original sample link is not a live job application.</p>
        {safeUrl && <a href={safeUrl} target="_blank" rel="noopener noreferrer"
          aria-label={`View original sample link for ${job.title} at ${job.company} (opens in a new tab)`}>
          View original sample link
        </a>}
      </div>
    </details>
  );
}

export default function JobFeed({ feed }) {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [ready, setReady] = useState(false);
  const queryRef = useRef(null);

  useEffect(() => {
    function readUrl() {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get("q") || "");
      setCity(normalizeCity(params.get("city") || ""));
    }
    readUrl();
    setReady(true);
    window.addEventListener("popstate", readUrl);
    return () => window.removeEventListener("popstate", readUrl);
  }, []);

  function updateFilters(nextCity, nextQuery) {
    setCity(nextCity);
    setQuery(nextQuery);
    const url = new URL(window.location.href);
    url.searchParams.delete("city");
    url.searchParams.delete("q");
    if (nextCity) url.searchParams.set("city", nextCity);
    if (nextQuery.trim()) url.searchParams.set("q", nextQuery.trim());
    window.history.replaceState(null, "", url);
  }

  function resetFilters() {
    updateFilters("", "");
    queryRef.current?.focus();
  }

  const matches = filterJobs(feed, city, query);
  const cities = [...new Set([...feed.map((job) => job.city), ...(city ? [city] : [])])].sort();
  const hasFilters = Boolean(city || query.trim());
  const filterSummary = [city, query.trim() ? `Roles matching “${query.trim()}”` : ""].filter(Boolean).join(" · ");

  return (
    <>
      <section className="discovery" aria-label="Find a role">
        <form id="filters" role="search" onSubmit={(event) => event.preventDefault()}>
          <div className="field search-field">
            <label htmlFor="query">What would you like to do?</label>
            <div className="input-wrap">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></svg>
              <input ref={queryRef} id="query" name="q" type="search" placeholder="Search a role, e.g. analyst"
                autoComplete="off" disabled={!ready} value={query} onChange={(event) => updateFilters(city, event.target.value)} />
            </div>
          </div>
          <div className="field city-field">
            <label htmlFor="city">Where would you like to work?</label>
            <div className="input-wrap">
              <LocationIcon />
              <select id="city" name="city" disabled={!ready} value={city} onChange={(event) => updateFilters(event.target.value, query)}>
                <option value="">All cities &amp; remote</option>
                {cities.map((name) => <option value={name} key={name}>{name}</option>)}
              </select>
            </div>
          </div>
        </form>
        <div className="quick-filters" aria-label="Popular role searches">
          <span>Try a role</span>
          {popularRoles.map((role) => {
            const active = query.trim().toLowerCase() === role.toLowerCase();
            return <button type="button" key={role} disabled={!ready} aria-pressed={active}
              onClick={() => updateFilters(city, active ? "" : role.toLowerCase())}>{role}</button>;
          })}
        </div>
      </section>

      <div className="feed-layout">
        <section id="feed" className="feed" aria-labelledby="feed-title" tabIndex={-1}>
          <div className="feed-heading">
            <div>
              <h2 id="feed-title">Explore opportunities</h2>
              <p id="result-count" role="status" aria-live="polite">{matches.length} {matches.length === 1 ? "opportunity" : "opportunities"} for your first step</p>
            </div>
            <span className="sort-label">Newest first</span>
          </div>
          {hasFilters && <div className="active-filters">
            <p>{filterSummary}</p><button type="button" onClick={resetFilters}>Clear filters</button>
          </div>}
          {matches.length === 0 && <div className="message-state">
            <span className="empty-symbol" aria-hidden="true">⌕</span>
            <h3>A different search might open a door.</h3>
            <p>Try another role or city, or clear your filters to see all opportunities.</p>
            <button type="button" className="primary-button" onClick={resetFilters}>Show all roles</button>
          </div>}
          <div id="job-list" className="job-list">
            {matches.map((job) => <JobRow key={job.id} job={job} />)}
          </div>
          <noscript><p className="message-state">All fresher roles are listed above. Enable JavaScript to use search and city filtering.</p></noscript>
        </section>

        <aside className="sidebar" aria-label="About this feed">
          <section className="fresher-note">
            <span className="note-icon" aria-hidden="true">✳</span>
            <h2>New to the<br />working world?</h2>
            <p>You’re in the right place. Every role here accepts applicants with 0 or 1 years of experience.</p>
            <div className="note-rule" />
            <p className="note-detail">That includes internships and roles with ranges like “0–2 years”.</p>
          </section>
          <section className="about-demo">
            <h2>A small note on this board</h2>
            <p>This is a hiring-task demo. Every company and job is fictional, and sample links aren’t live applications.</p>
            <p>Titles are shown as supplied. Eligibility comes from each post’s experience requirement.</p>
          </section>
        </aside>
      </div>
    </>
  );
}
