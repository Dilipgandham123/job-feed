from copy import deepcopy

import pytest

from jobfeed.feed import dedupe, fresher_feed, min_years, search


@pytest.fixture
def jobs():
    return [
        dict(id="old", company="Acme", title="Data Analyst", city="Pune",
             experience="0-2 yrs", posted_on="2026-11-01"),
        dict(id="new", company="Beta", title="Business Analyst", city="PUNE",
             experience="1-3 years", posted_on="2026-11-30"),
        dict(id="senior", company="Gamma", title="Data Analyst", city="Pune",
             experience="3-5 years", posted_on="2026-11-29"),
        dict(id="alias", company="Delta", title="Engineer", city="Bangalore",
             experience="Internship", posted_on="2026-11-20"),
    ]


def test_search_combines_filters_and_orders_newest_first(jobs):
    assert [j["id"] for j in search(jobs, " pune ", " ANALYST ")] == ["new", "old"]
    assert all(j["city"] == "Pune" for j in search(jobs, "Pune"))


def test_search_can_include_experienced_jobs(jobs):
    assert [j["id"] for j in search(jobs, "Pune", "analyst", False)] == [
        "new", "senior", "old",
    ]


@pytest.mark.parametrize("city", ["Bengaluru", " BANGALORE "])
def test_search_resolves_city_aliases(jobs, city):
    result = search(jobs, city=city)
    assert [j["id"] for j in result] == ["alias"]
    assert result[0]["city"] == "Bengaluru"


def test_search_empty_filters_missing_matches_and_empty_input(jobs):
    assert search(jobs, " ", " ") == search(jobs)
    assert search(jobs, city="Chennai") == []
    assert search(jobs, role_contains="unmatched") == []
    assert search([]) == []


def test_dedupe_normalizes_identity_and_keeps_first(jobs):
    original = jobs[-1]
    duplicate = dict(original, company=" DELTA ", title="ENGINEER", city="Bengaluru",
                     url="https://example.com/job?utm_source=feed")
    assert dedupe([original, duplicate]) == [original]
    assert len(search([original, duplicate])) == 1


def test_search_does_not_mutate_input(jobs):
    before = deepcopy(jobs)
    result = search(jobs, fresher_only=False)
    result[0]["city"] = "Changed"
    assert jobs == before


@pytest.mark.parametrize("experience, expected", [
    ("FRESHERS welcome", 0), ("Internship", 0), ("5+ years", 5),
    ("not specified", None), ("3 to 1 years", 1),
])
def test_experience_boundaries(experience, expected):
    assert min_years(experience) == expected


def test_fresher_feed_excludes_unknown_experience(jobs):
    unknown = dict(jobs[0], company="Unknown", experience="not specified")
    assert unknown not in fresher_feed(jobs + [unknown])
