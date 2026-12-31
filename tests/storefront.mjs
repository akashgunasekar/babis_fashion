import assert from "node:assert/strict";
import { createServer } from "node:http";
import next from "next";
import { chromium } from "playwright-core";

const app = next({dev:false});
await app.prepare();
const server = createServer(app.getRequestHandler());
await new Promise(resolve => server.listen(0,"127.0.0.1",resolve));
const base = "http://127.0.0.1:" + server.address().port;
let browser;
try {
  browser = await chromium.launch({channel:"chrome"});
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  const products = [...sitemap.matchAll(/<loc>([^<]+\/products\/[^<]+)<\/loc>/g)];
  assert.ok(products.length >= 12);
  const images = new Set();
  for (const [,url] of products) {
    const html = await (await fetch(base + new URL(url).pathname)).text();
    const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
    assert.equal(new URL(image).origin,new URL(url).origin);
    const path = new URL(image).pathname;
    assert.match(path,/^\/images\/share\/BF-[WT]\d+\.jpg$/);
    const response = await fetch(base+path);
    assert.equal(response.headers.get("content-type"),"image/jpeg");
    assert.ok((await response.arrayBuffer()).byteLength > 10000);
    images.add(path);
  }
  assert.equal(images.size,products.length);
  console.log(images.size, "unique product preview images verified");
  for (const [width,height] of [[375,812],[1470,798],[1024,600]]) {
    const page = await browser.newPage({viewport:{width,height}});
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("download", () => errors.push("Unexpected order download"));
    await page.addInitScript(() => {
      Object.defineProperties(navigator, {
        canShare: {value: () => true},
        share: {value: async () => { window.unexpectedShare = true; }}
      });
    });
    page.on("pageerror", e => errors.push(e.message));
    await page.addInitScript(() => { window.open = url => {window.testUrl = url; return null;}; });
    await page.context().route("**/*", route => route.request().url().startsWith(base + "/") ? route.continue() : route.abort());
    for (const path of ["/","/about","/shipping","/privacy","/returns","/contact","/categories"]) {
      const response = await page.goto(base+path);
      assert.equal(response.status(),200,path);
      await page.locator("main h1").first().waitFor();
      await page.evaluate(() => document.fonts.ready.then(()=>true));
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),path+" overflow at "+width);
      assert.ok(await page.locator('a[href="https://www.instagram.com/_babis_fashion"]').count());
      if (path === "/") {
        const hero = page.locator("#collection-heroes");
        const current = hero.locator('[data-active=true]');
        await current.locator("img").evaluate(img => img.decode());
        if (process.env.CAPTURE_HERO) await page.screenshot({path:"/tmp/babi-hero-"+width+".jpg"});
        assert.equal(await current.locator("a").getAttribute("href"), "/categories?category=western");
        if (width === 1470) {
          await hero.locator('[data-active=true] a[href$=traditional]').waitFor({timeout:8500});
          await hero.locator('[data-active=true] a[href$=western]').waitFor({timeout:8500});
          await hero.getByLabel("Next collection").click();
        } else {
          await hero.getByLabel("Next collection").click();
        }
        await current.locator("img").evaluate(img => img.decode());
        assert.equal(await current.locator("a").getAttribute("href"), "/categories?category=traditional");
        await hero.getByLabel("Previous collection").click();
        await hero.getByLabel("Pause slideshow").waitFor();
        if (width === 1470) {
          await current.locator("a").focus();
          await hero.locator('[data-active=true] a[href$=traditional]').waitFor({timeout:8500});
          await hero.locator('[data-active=true] a[href$=western]').waitFor({timeout:8500});
          console.log("Two autoplay cycles verified including manual navigation and focus");
        }
        await hero.getByLabel("Pause slideshow").click();
        await hero.getByLabel("Play slideshow").click();
        await hero.getByLabel("Pause slideshow").click();
        await hero.getByLabel("Show Western Wear").press("ArrowRight");
        assert.equal(await current.locator("a").getAttribute("href"), "/categories?category=traditional");
        async function verifyLogo(tone, index = 0) {
          const logo = page.locator('img[src*="new_' + tone + '_logo"]').nth(index);
          await logo.scrollIntoViewIfNeeded();
          await logo.evaluate(img => img.decode());
          assert.ok(await logo.isVisible());
        }
        await verifyLogo("light");
        if (width < 768) {
          await page.getByLabel("Open navigation menu").click();
          await verifyLogo("dark");
          await page.keyboard.press("Escape");
        }
        await verifyLogo("light", 1);
      }
      if (path === "/contact") {
        await page.locator('[name=fullName]').fill("Test Visitor");
        await page.locator('[name=phone]').fill("9000000000");
        await page.locator('textarea[name=message]').fill("Test size enquiry");
        await page.locator('form button[type=submit]').click();
        await page.waitForFunction(()=>Boolean(window.testUrl));
        const link = new URL(await page.evaluate(()=>window.testUrl));
        assert.equal(link.origin+link.pathname,"https://wa.me/919789569580");
        assert.match(link.searchParams.get("text"),/Test size enquiry/);
      }
      console.log(width,path);
    }
    const search = page.getByPlaceholder("Search styles...");
    await search.pressSequentially("satin dress",{delay:40});
    assert.equal(await search.inputValue(),"satin dress");
    const cards = page.locator('button[aria-label^="Quick view"]');
    await page.waitForFunction(()=>document.querySelectorAll('button[aria-label^="Quick view"]').length===1);
    await cards.first().click();
    await page.getByRole("dialog").waitFor();
    assert.ok(await page.getByRole("button",{name:/Order on WhatsApp/}).count());
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({state:"hidden"});
    await page.goto(base + "/categories?category=western");
    await page.getByRole("button", {name:/Quick view Ivory Tailored/}).click();
    const dialog = page.getByRole("dialog");
    const checkPlacement = async () => {
      const orderButton = dialog.getByRole("button", {name:/Order on WhatsApp/i});
      assert.ok(await orderButton.evaluate(el => {
        const r = el.getBoundingClientRect();
        return r.top > 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth &&
          [r.top+3,r.bottom-3].every(y => el.contains(document.elementFromPoint(r.x+r.width/2,y)));
      }), "WhatsApp button clipped at " + width);
    };
    await dialog.getByRole("button", {name:"Close product quick view"}).waitFor();
    await dialog.evaluate(el => Promise.all(el.getAnimations({subtree:true}).filter(a=>a.effect.getTiming().iterations===1).map(a=>a.finished.catch(()=>{}))));
    await checkPlacement();
    await dialog.getByRole("button", {name:"M", exact:true}).click();
    await checkPlacement();
    assert.equal(await dialog.getByText(/Save order image|Choose WhatsApp|Open business chat/).count(),0);
    await dialog.getByRole("button", {name:/Order on WhatsApp/i}).click();
    await page.waitForFunction(()=>Boolean(window.testUrl));
    const order = new URL(await page.evaluate(()=>window.testUrl));
    assert.equal(order.origin + order.pathname, "https://wa.me/919789569580");
    for (const detail of ["BF-W002", "Size: M", "Warm Ivory", "Quantity: 1", "Product Total: ₹6,400"]) {
      assert.ok(order.searchParams.get("text").includes(detail), detail);
    }
    assert.ok(!await page.evaluate(()=>window.unexpectedShare));
    const links = order.searchParams.get("text").match(/https?:\/\/\S+/g);
    assert.equal(links.length,1);
    assert.equal(new URL(links[0]).pathname,"/products/ivory-tailored-silk-blazer-coord");
    console.log(width, "WhatsApp blazer order verified");
    assert.deepEqual(errors,[]);
    await page.context().close();
  }
} finally {
  await browser?.close();
  server.close();
  await app.close();
}
