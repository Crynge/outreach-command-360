from pathlib import Path
import os

from playwright.sync_api import sync_playwright


def main() -> None:
    artifact_dir = Path("docs/screenshots")
    artifact_dir.mkdir(parents=True, exist_ok=True)
    app_base_url = os.environ.get("APP_BASE_URL", "http://127.0.0.1:3000")

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1600, "height": 2200}, device_scale_factor=1.2)
        page.goto(app_base_url, wait_until="domcontentloaded")
        page.wait_for_timeout(2500)
        page.screenshot(path=str(artifact_dir / "dashboard-hero.png"))
        page.screenshot(path=str(artifact_dir / "dashboard-home.png"), full_page=True)
        page.evaluate("window.scrollTo(0, 1100)")
        page.wait_for_timeout(400)
        page.screenshot(path=str(artifact_dir / "operations-board.png"))
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(200)
        page.screenshot(path="docs/social-preview.png")
        browser.close()


if __name__ == "__main__":
    main()
