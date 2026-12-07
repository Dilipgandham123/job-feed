import pytest

from jobfeed import api


@pytest.fixture
def client(monkeypatch):
    monkeypatch.setattr(api, "JOBS", [
        dict(id="old", company="Acme", title="Data Analyst", city="Pune",
             experience="0-2 yrs", posted_on="2026-11-01"),
        dict(id="senior", company="Beta", title="Data Analyst", city="Pune",
             experience="5+ years", posted_on="2026-11-30"),
        dict(id="new", company="Gamma", title="Engineer", city="Bangalore",
             experience="Fresher", posted_on="2026-11-20"),
    ])
    api.app.config.update(TESTING=True)
    return api.app.test_client()


def test_default_feed_is_json_fresher_only_and_sorted(client):
    response = client.get("/jobs")
    assert response.status_code == 200
    assert response.is_json
    assert [j["id"] for j in response.json] == ["new", "old"]


def test_endpoint_combines_query_filters(client):
    response = client.get("/jobs?city=PUNE&q=ANALYST")
    assert response.status_code == 200
    assert [j["id"] for j in response.json] == ["old"]
    assert response.json[0]["city"] == "Pune"


def test_endpoint_all_experience_and_city_alias(client):
    response = client.get("/jobs?city=Pune&fresher_only=false")
    assert [j["id"] for j in response.json] == ["senior", "old"]
    assert client.get("/jobs?city=Bengaluru").json[0]["id"] == "new"


def test_endpoint_returns_empty_array_for_no_match(client):
    response = client.get("/jobs?q=no-such-role")
    assert response.status_code == 200
    assert response.json == []


@pytest.mark.parametrize("value", ["yes", "0", ""])
def test_invalid_boolean_returns_json_error(client, value):
    response = client.get("/jobs", query_string={"fresher_only": value})
    assert response.status_code == 400
    assert response.json == {"error": "fresher_only must be true or false"}


def test_endpoint_does_not_accept_writes(client):
    assert client.post("/jobs").status_code == 405
