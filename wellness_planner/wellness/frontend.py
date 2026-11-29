# AI ASSISTANCE: Drafted with Claude (Anthropic) and reviewed by Bobby Hughes.
"""Serves the built React front end from Flask, for the published app - Bobby (deployment).

WHAT THIS FILE DOES
    In development, Vite serves the pages and forwards /api to Flask (see start.sh).
    A published app runs one server, so here Flask also sends the built pages: real files
    (like /assets/index-abc.js or /images/photo-sleep.webp) as they are, and index.html
    for page addresses like /log or /schedule, so React can show the right page.

HOW IT CONNECTS
    - __init__.py calls init_app(app) when FRONTEND_DIST is set (deploy.sh sets it to
      wellness_frontend/artifacts/student-wellness-planner/dist/public after building).
    - /api routes are matched first; an unknown /api address gets a 404, not a page.
"""
import os

from flask import abort, send_from_directory


def init_app(app):
    dist = os.path.abspath(app.config["FRONTEND_DIST"])

    @app.route("/", defaults={"path": ""})
    @app.route("/<path:path>")
    def frontend(path):
        if path == "api" or path.startswith("api/"):
            abort(404)
        if path and os.path.isfile(os.path.join(dist, path)):
            return send_from_directory(dist, path)
        # Any other address is a page in the React app.
        return send_from_directory(dist, "index.html")
