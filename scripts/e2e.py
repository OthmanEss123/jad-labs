"""
End-to-end checks against a running server (Playwright for Python + Chrome).
Usage:  BASE_URL=http://localhost:3000 python3 scripts/e2e.py [--expect-delivery]
  --expect-delivery : the server has CONTACT_WEBHOOK_URL / Resend configured → expects a real success state.
Requires: pip install playwright (and a Chrome/Chromium; set CHROME_PATH if not /usr/bin/google-chrome).
"""
import asyncio, json, os, sys, time, urllib.request, urllib.error
from playwright.async_api import async_playwright, expect

BASE = os.environ.get("BASE_URL", "http://localhost:3000").rstrip("/")
CHROME = os.environ.get("CHROME_PATH", "/usr/bin/google-chrome")
EXPECT_DELIVERY = "--expect-delivery" in sys.argv
results = []

def ok(name, cond, detail=""):
    results.append((name, bool(cond), detail))
    print(("PASS " if cond else "FAIL ") + name + (f" — {detail}" if detail else ""))

def post(payload, ctype="application/json", ip="10.0.0.1"):
    data = payload if isinstance(payload, bytes) else json.dumps(payload).encode()
    req = urllib.request.Request(BASE + "/api/contact", data=data, method="POST",
                                 headers={"Content-Type": ctype, "X-Forwarded-For": ip})
    try:
        with urllib.request.urlopen(req, timeout=15) as r:
            return r.status, json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read() or b"{}")

VALID = {"name": "Test E2E", "company": "", "email": "test@example.com", "phone": "", "service": "Digital & Web",
         "budget": "", "timeline": "", "message": "Message de test automatisé suffisamment long.", "consent": True,
         "website": ""}

def api_tests():
    s, b = post({}, ip="10.0.0.2"); ok("API empty body → 422 with field errors", s == 422 and "email" in b.get("errors", {}), f"{s}")
    s, b = post(b"name=x", ctype="application/x-www-form-urlencoded", ip="10.0.0.3"); ok("API wrong content-type → 415", s == 415, f"{s}")
    s, b = post(b"{bad json", ip="10.0.0.4"); ok("API invalid JSON → 400", s == 400, f"{s}")
    s, b = post({**VALID, "startedAt": int(time.time() * 1000)}, ip="10.0.0.5"); ok("API too-fast submission rejected", s == 400, f"{s} {b}")
    s, b = post({**VALID, "website": "x", "startedAt": int(time.time() * 1000) - 60000}, ip="10.0.0.6"); ok("API honeypot rejected", s == 400, f"{s}")
    s, b = post({**VALID, "startedAt": int(time.time() * 1000) - 60000}, ip="10.0.0.7")
    if EXPECT_DELIVERY:
        ok("API valid brief → 200 ok (delivery confirmed)", s == 200 and b.get("ok") is True, f"{s} {b}")
    else:
        ok("API valid brief without backend → 503 not_configured (no fake success)", s == 503 and b.get("status") == "not_configured", f"{s} {b}")
    codes = [post({}, ip="10.0.0.99")[0] for _ in range(6)]
    ok("API rate limit → 429 after 5 requests / 10 min", codes[-1] == 429, str(codes))

async def browser_tests():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME)
        # Desktop keyboard
        ctx = await b.new_context(viewport={"width": 1440, "height": 900})
        pg = await ctx.new_page()
        errors = []
        pg.on("pageerror", lambda e: errors.append(str(e)))
        await pg.goto(BASE + "/", wait_until="networkidle")
        ok("Home has exactly one h1", await pg.locator("h1").count() == 1)
        await pg.keyboard.press("Tab")
        ok("First Tab focuses the skip link", await pg.evaluate("document.activeElement.classList.contains('skip-link')"))
        ok("Active nav item has aria-current=page", await pg.locator('.site-nav a[aria-current="page"]').first.inner_text() == "Accueil")
        toggle = pg.locator(".site-nav__subtoggle")
        await toggle.focus(); await pg.keyboard.press("Enter")
        ok("Expertises submenu opens with keyboard", await toggle.get_attribute("aria-expanded") == "true" and await pg.locator(".site-nav__dropdown").is_visible())
        await pg.keyboard.press("Escape")
        ok("Escape closes submenu", await toggle.get_attribute("aria-expanded") == "false")
        if await pg.locator(".pcar").count():
            live = pg.locator(".pcar p[aria-live]")
            before = await live.inner_text()
            await pg.locator(".pcar__controls .round-btn").nth(1).click()
            after = await live.inner_text()
            ok("Carousel next button changes the active project (announced)", before != after, after)
            await pg.locator(".pcar .chip", has_text="Stratégie").click()
            ok("Carousel category filter works", "1 sur" in await pg.locator(".pcar__item").first.get_attribute("aria-label") and await pg.locator(".pcar__item").count() >= 1)
        imgs = await pg.evaluate("Array.from(document.images).filter(i=>!i.hasAttribute('alt')).length")
        ok("Every <img> has an alt attribute", imgs == 0, str(imgs))
        ok("No uncaught page errors on home", not errors, "; ".join(errors[:3]))

        # Projects filter + URL
        await pg.goto(BASE + "/projets", wait_until="networkidle")
        cards = await pg.locator(".project-grid > li").count()
        if cards:
            await pg.locator(".chips .chip", has_text="Branding").click()
            ok("Portfolio filter reduces list and updates URL", await pg.locator(".project-grid > li").count() < cards and "categorie=Branding" in pg.url, pg.url)

        # Form: empty submit
        await pg.goto(BASE + "/contact", wait_until="networkidle")
        await pg.wait_for_timeout(300)
        await pg.locator(".brief__submit").click()
        ok("Empty form shows errors with aria-invalid", await pg.locator('[aria-invalid="true"]').count() >= 4)
        ok("Focus moves to first invalid field", await pg.evaluate("document.activeElement.name") == "name")
        await pg.wait_for_timeout(3200)  # anti-bot minimum delay
        await pg.fill('input[name="name"]', "Test Navigateur")
        await pg.fill('input[name="email"]', "navigateur@example.com")
        await pg.select_option('select[name="service"]', "Branding & Identité")
        await pg.fill('textarea[name="message"]', "Brief de test envoyé par le test E2E du navigateur.")
        await pg.check('input[name="consent"]')
        await pg.locator(".brief__submit").click()
        if EXPECT_DELIVERY:
            await expect(pg.locator(".form-status--success")).to_be_visible(timeout=10000)
            ok("Valid form → success state shown only after confirmed delivery", True)
        else:
            await expect(pg.locator(".form-status--warn")).to_be_visible(timeout=10000)
            ok("Valid form without backend → explicit 'not sent' preview message", "pas été envoyé" in await pg.locator(".form-status--warn").inner_text())
        await ctx.close()

        # Mobile menu
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        pg = await ctx.new_page()
        await pg.goto(BASE + "/", wait_until="networkidle")
        burger = pg.locator(".site-header__burger")
        await burger.click()
        ok("Mobile menu opens as modal dialog", await pg.locator('.mobile-menu[role="dialog"]').is_visible())
        ok("Focus moved inside the menu", await pg.evaluate("!!document.activeElement.closest('.mobile-menu')"))
        await pg.keyboard.press("Escape")
        ok("Escape closes mobile menu and restores focus", await pg.locator(".mobile-menu").is_hidden() and await pg.evaluate("document.activeElement.classList.contains('site-header__burger')"))
        await burger.click()
        await pg.locator(".mobile-menu a", has_text="Le Lab").first.click()
        await pg.wait_for_url("**/le-lab")
        ok("Mobile menu navigation works and closes menu", await pg.locator(".mobile-menu").is_hidden())
        sw = await pg.evaluate("document.documentElement.scrollWidth")
        ok("No horizontal scroll at 390px on /le-lab", sw <= 390, str(sw))
        await ctx.close()

        # Reduced motion → no WebGL
        ctx = await b.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        pg = await ctx.new_page()
        await pg.goto(BASE + "/?force3d", wait_until="networkidle")
        modes = await pg.evaluate("Array.from(document.querySelectorAll('[data-scene]')).map(e=>e.dataset.mode)")
        ok("prefers-reduced-motion → SVG fallbacks only", modes and all(m == "fallback" for m in modes), str(modes))
        ok("Reduced motion: reveal content visible", await pg.evaluate("getComputedStyle(document.querySelector('[data-reveal]')).opacity") == "1")
        await ctx.close()

        # JS disabled → content still readable
        ctx = await b.new_context(java_script_enabled=False)
        pg = await ctx.new_page()
        await pg.goto(BASE + "/")
        ok("Without JavaScript: hero title and service links present", "Des idées qui créent" in await pg.locator("h1").inner_text() and await pg.locator(".hero__services a").count() == 5)
        await ctx.close()

        # 404
        ctx = await b.new_context(); pg = await ctx.new_page()
        r = await pg.goto(BASE + "/page-qui-nexiste-pas")
        ok("Unknown route returns 404 page", r.status == 404 and "n’existe pas" in await pg.locator("h1").inner_text())
        await ctx.close()
        await b.close()

api_tests()
asyncio.run(browser_tests())
failed = [r for r in results if not r[1]]
print(f"\n{len(results) - len(failed)}/{len(results)} checks passed")
sys.exit(1 if failed else 0)
