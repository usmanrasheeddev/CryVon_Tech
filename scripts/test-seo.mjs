import assert from "node:assert/strict";
import { request } from "node:http";
const base = new URL(process.argv[2] || "http://localhost:3160");
const origin = "https://getcryvon.tech";
const detail = "/services/ecommerce-website-development";
const home = path => origin + path;
const get = path => fetch(new URL(path, base), { redirect: "manual" });
const robots = await get("/robots.txt");
assert.equal(robots.status, 200);
assert.match(await robots.text(), /Sitemap: https:\/\/getcryvon\.tech\/sitemap\.xml/);
const sitemap = await get("/sitemap.xml");
assert.equal(sitemap.status, 200);
const locations = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([,url])=>url);
assert.ok(locations.length >= 9 && locations.every(url => url.startsWith(origin + "/")));
assert.ok(locations.includes(home(detail)));
for (const path of ["/", "/services", "/projects", detail]) {
  const response = await get(path);
  assert.equal(response.status, 200, path);
  const html = await response.text();
  const link = html.match(/<link rel="canonical" href="([^"]+)"/);
  assert.equal(link ? new URL(link[1]).href : null, new URL(home(path)).href, path + " canonical");
  assert.ok(!html.includes("www.cryvon.tech"), path + " stale hostname");
  if (path === "/" || path === "/services" || path === "/projects") assert.ok(html.includes(`href="${detail}"`), path + " lacks store link");
  if (path === detail) {
    for(const str of ["RB Heaters", "BreadcrumbList", 'href="/contact"', 'https://wa.me/923044993095', "E-commerce Website Development in Gujranwala"]) {
      assert.ok(html.includes(str), "landing page missing " + str);
    }
  }
}
// Check the production host rule against a locally running build only.
if (["localhost","127.0.0.1"].includes(base.hostname)) {
  const redirect = await new Promise((resolve, reject) => {
    const req = request(new URL(detail, base), { headers: { Host: "www.getcryvon.tech" } }, response => {
      const value = [response.statusCode,response.headers.location];
      response.resume();
      resolve(value);
    });
    req.on("error",reject); req.end();
  });
  assert.deepEqual(redirect, [308,home(detail)]);
}
console.log("PASS canonical URLs, sitemap/robots, landing page, internal links, contact paths and local www redirect.");
