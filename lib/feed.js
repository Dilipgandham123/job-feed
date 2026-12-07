const aliases = {
  bangalore: "Bengaluru", gurgaon: "Gurugram", delhi: "New Delhi", "navi mumbai": "Mumbai",
};

export function normalizeCity(city) {
  const value = city.trim().toLowerCase();
  return aliases[value] ?? value.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function minYears(experience) {
  const value = experience.toLowerCase();
  if (value.includes("fresher") || value.includes("intern")) return 0;
  const numbers = value.match(/\d+/g);
  return numbers ? Math.min(...numbers.map(Number)) : null;
}

export function createFresherFeed(jobs) {
  const seen = new Set();
  return jobs.filter((job) => {
    const key = JSON.stringify([
      job.company.trim().toLowerCase(), job.title.trim().toLowerCase(),
      normalizeCity(job.city).toLowerCase(),
    ]);
    if (seen.has(key)) return false;
    seen.add(key);
    const years = minYears(job.experience);
    return years !== null && years <= 1;
  }).map((job) => ({ ...job, city: normalizeCity(job.city) }))
    .sort((a, b) => b.posted_on.localeCompare(a.posted_on));
}

export function filterJobs(jobs, city = "", query = "") {
  const place = normalizeCity(city);
  const role = query.trim().toLowerCase();
  return jobs.filter((job) => (!place || job.city === place)
    && job.title.toLowerCase().includes(role));
}
