"""HTTP access to the fictional job feed."""

import os
from pathlib import Path

from flask import Flask, jsonify, request

from jobfeed.feed import load, search

app = Flask(__name__)
JOBS = load(Path(__file__).resolve().parent.parent / "data" / "jobs.json")


@app.get("/")
def index():
    return jsonify(name="Fictional fresher job feed", example="/jobs?city=Pune&q=analyst")


@app.get("/jobs")
def jobs():
    fresher_only = request.args.get("fresher_only", "true").strip().casefold()
    if fresher_only not in {"true", "false"}:
        return jsonify(error="fresher_only must be true or false"), 400
    return jsonify(search(
        JOBS,
        city=request.args.get("city"),
        role_contains=request.args.get("q"),
        fresher_only=fresher_only == "true",
    ))


if __name__ == "__main__":
    from waitress import serve

    serve(app, host="0.0.0.0", port=int(os.environ.get("PORT", "8000")))
