import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { createFresherFeed, filterJobs, minYears, normalizeCity } from "../lib/feed.js";

const fixture = JSON.parse(await readFile(new URL("../data/jobs.json", import.meta.url), "utf8"));
const feed = createFresherFeed(fixture);

test("normalizes aliases and whitespace", () => {
  assert.equal(normalizeCity(" BANGALORE "), "Bengaluru");
  assert.equal(normalizeCity("Navi Mumbai"), "Mumbai");
  assert.equal(normalizeCity("PUNE"), "Pune");
});

test("uses the lowest experience and excludes unknown requirements", () => {
  assert.equal(minYears("0-2 yrs"), 0);
  assert.equal(minYears("1-3 years"), 1);
  assert.equal(minYears("INTERNSHIP"), 0);
  assert.equal(minYears("not specified"), null);
  assert.equal(createFresherFeed([{ ...fixture[0], experience: "not specified" }]).length, 0);
});

test("deduplicates normalized identity, keeps first and does not mutate input", () => {
  const job = { ...fixture[0], company: "Acme", title: "Analyst", city: "Bangalore", experience: "Fresher" };
  const jobs = [job, { ...job, company: " ACME ", title: "ANALYST", city: "Bengaluru", url: `${job.url}?utm_source=feed` }];
  const before = structuredClone(jobs);
  const result = createFresherFeed(jobs);
  assert.equal(result.length, 1);
  assert.equal(result[0].city, "Bengaluru");
  result[0].title = "Changed";
  assert.deepEqual(jobs, before);
});

test("actual fixture returns 164 eligible jobs newest first", () => {
  assert.equal(feed.length, 164);
  assert.ok(feed.every((job) => minYears(job.experience) <= 1));
  assert.deepEqual(feed.map((job) => job.posted_on), feed.map((job) => job.posted_on).sort().reverse());
});

test("city and role filters combine, ignoring case and whitespace", () => {
  const result = filterJobs(feed, " PUNE ", " ANALYST ");
  assert.equal(result.length, 1);
  assert.equal(result[0].id, "J156");
  assert.deepEqual(filterJobs(feed, "Bangalore"), filterJobs(feed, "Bengaluru"));
});

test("blank filters and unmatched input behave predictably", () => {
  assert.deepEqual(filterJobs(feed, " ", " "), feed);
  assert.deepEqual(filterJobs(feed, "Atlantis"), []);
  assert.deepEqual(filterJobs(feed, "", "no such role"), []);
  assert.deepEqual(filterJobs([], "Pune", "analyst"), []);
});
