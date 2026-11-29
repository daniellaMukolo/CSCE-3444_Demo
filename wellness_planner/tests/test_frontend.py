# AI ASSISTANCE: Drafted with Claude (Anthropic) and reviewed by Bobby Hughes.
"""Tests for the published app, where Flask also serves the built React pages (frontend.py)."""
import pytest

from wellness import create_app
from wellness.db import init_db


@pytest.fixture
def published(tmp_path):
    """A client for an app with FRONTEND_DIST set to a tiny fake build."""
    dist = tmp_path / "dist"
    (dist / "assets").mkdir(parents=True)
    (dist / "index.html").write_text("<div id=root></div>")
    (dist / "assets" / "app.js").write_text("console.log('hi')")
    app = create_app({"TESTING": True, "SECRET_KEY": "test", "FRONTEND_DIST": str(dist),
                      "DATABASE": str(tmp_path / "test.sqlite")})
    with app.app_context():
        init_db()
    return app.test_client()


def test_pages_get_the_react_app(published):
    # "/" and React page addresses (which the old HTML pages also used) all get index.html.
    for path in ("/", "/log", "/progress", "/profile", "/sign-up"):
        response = published.get(path)
        assert response.status_code == 200
        assert b'<div id=root>' in response.data


def test_built_files_are_served_as_is(published):
    response = published.get("/assets/app.js")
    assert response.status_code == 200
    assert b"console.log" in response.data


def test_api_still_works_and_unknown_api_is_404(published):
    assert published.get("/api/auth/me").status_code in (200, 401)
    assert published.get("/api/no-such-route").status_code == 404
