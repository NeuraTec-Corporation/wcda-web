import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { access, mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "parse5";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputRoot = path.join(projectRoot, "out-hostinger");
const vercelOutputRoot = path.join(projectRoot, "out");
const referenceRoot = path.join(projectRoot, "reference-html");
const manifestPath = path.join(projectRoot, "evidence", "html-baseline-20261018", "manifest.json");
const evidencePath = path.join(projectRoot, "evidence", "pages", "hostinger-http-verification.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const originalFiles = manifest.files.filter((file) => file.path.endsWith(".html")).map((file) => file.path);
const comparedTags = [
  "a",
  "button",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "iframe",
  "img",
  "input",
  "li",
  "option",
  "p",
  "select",
  "source",
  "textarea",
  "video",
];
const assetAttributes = ["src", "poster", "data-background", "data-bg", "data-image-src"];

const pageFiles = [...originalFiles, "outreach.html"];
assert.equal(originalFiles.length, 25, "Expected exactly 25 original HTML pages");

async function listHtmlFiles(directory, relative = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const childRelative = path.join(relative, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listHtmlFiles(path.join(directory, entry.name), childRelative)));
    } else if (path.extname(entry.name).toLowerCase() === ".html") {
      files.push(childRelative.split(path.sep).join("/"));
    }
  }
  return files;
}

const exportedHtmlFiles = await listHtmlFiles(outputRoot);
assert.deepEqual(
  exportedHtmlFiles.sort(),
  [...pageFiles].sort(),
  "Hostinger export must contain the original HTML pages and Outreach",
);

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ttf": "font/ttf",
  ".webm": "video/webm",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end();
    return;
  }

  let filePath;
  try {
    const pathname = decodeURIComponent(new URL(request.url ?? "/", "http://127.0.0.1").pathname);
    filePath = path.resolve(outputRoot, `.${pathname}`);
  } catch (error) {
    console.error("Invalid local HTTP request path:", error);
    response.writeHead(400);
    response.end();
    return;
  }

  if (filePath !== outputRoot && !filePath.startsWith(`${outputRoot}${path.sep}`)) {
    response.writeHead(403);
    response.end();
    return;
  }

  try {
    if ((await stat(filePath)).isDirectory()) filePath = path.join(filePath, "index.html");
    const body = await readFile(filePath);
    const contentType = contentTypes[path.extname(filePath).toLowerCase()] ?? "application/octet-stream";
    response.writeHead(200, { "Content-Type": contentType });
    response.end(request.method === "HEAD" ? undefined : body);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") {
      response.writeHead(404);
      response.end();
      return;
    }
    console.error(`Failed serving ${filePath}:`, error);
    response.writeHead(500);
    response.end();
  }
});

await new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", resolve);
});

const address = server.address();
assert(address && typeof address !== "string", "Expected an IPv4 loopback server address");
const origin = `http://127.0.0.1:${address.port}`;
const navigationTargets = new Set();
const resourceTargets = new Set();

function collectNodes(node, visit) {
  visit(node);
  for (const child of node.childNodes ?? []) collectNodes(child, visit);
}

function walkPageBody(node, visit, ignored = false) {
  const skip = ignored || node.tagName === "script" || node.tagName === "style";
  if (!skip) visit(node);
  for (const child of node.childNodes ?? []) walkPageBody(child, visit, skip);
}

function findBody(node) {
  if (node.tagName === "body") return node;
  for (const child of node.childNodes ?? []) {
    const match = findBody(child);
    if (match) return match;
  }
  return undefined;
}

function pageFacts(html, development = false) {
  const body = findBody(parse(html));
  assert(body, "Expected exported HTML to contain a body");
  // Only the development navigation includes the Pages dropdown.
  const menus = [];
  walkPageBody(body, node => {
    if (node.tagName === "a" && node.parentNode?.tagName === "li" &&
        node.childNodes.some(child => child.value?.trim() === "Pages")) menus.push(node.parentNode);
  });
  assert.equal(menus.length, development ? 1 : 0, "Unexpected Pages menu");
  for (const menu of menus) {
    const siblings = menu.parentNode.childNodes;
    siblings.splice(siblings.indexOf(menu), 1);
  }
  const counts = Object.fromEntries(comparedTags.map((tagName) => [tagName, 0]));
  const text = [];
  const links = [];
  const assets = [];

  walkPageBody(body, (node) => {
    if (node.tagName && node.tagName in counts) counts[node.tagName] += 1;
    if (node.nodeName === "#text") {
      const normalized = node.value.replace(/\s+/g, " ").trim();
      if (normalized) text.push(normalized);
    }
    if (!node.attrs) return;
    for (const attribute of node.attrs) {
      if (node.tagName === "a" && attribute.name === "href") links.push(attribute.value);
      if (assetAttributes.includes(attribute.name)) {
        assets.push(attribute.value.replace(/^\/wcda-assets\//, ""));
      }
    }
  });

  return {
    counts,
    textSha256: createHash("sha256").update(text.join("\n")).digest("hex"),
    links,
    assets,
  };
}

function vercelPagePath(pageFile) {
  if (pageFile === "index.html") return path.join(vercelOutputRoot, "index.html");
  if (pageFile === "404.html") return path.join(vercelOutputRoot, "404.html");
  return path.join(vercelOutputRoot, pageFile, "index.html");
}

async function checkAssetVersions(html) {
  const pattern = /(\/(?:brand|wcda-assets)\/[\w./-]+)\?v=([0-9a-f]{12})/g;
  for (const [, asset, version] of html.matchAll(pattern)) {
    const bytes = await readFile(path.join("out-hostinger", asset));
    assert.equal(version, createHash("sha256").update(bytes).digest("hex").slice(0,12), asset);
  }
  return html.replace(pattern, "$1");
}

async function assetsEquivalent(left, right) {
  if (left.length !== right.length) return false;
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] === right[index]) continue;
    if (
      !left[index].startsWith("/_next/static/media/") ||
      !right[index].startsWith("/_next/static/media/")
    ) {
      return false;
    }
    const [leftBytes, rightBytes] = await Promise.all([
      readFile(path.join(vercelOutputRoot, left[index].slice(1))),
      readFile(path.join(outputRoot, right[index].slice(1))),
    ]);
    if (!leftBytes.equals(rightBytes)) return false;
  }
  return true;
}

function sameOriginTarget(value, baseUrl) {
  if (!value) return undefined;
  const url = new URL(value, baseUrl);
  if (url.origin !== origin || !["http:", "https:"].includes(url.protocol)) return undefined;
  return `${url.pathname}${url.search}`;
}

function addTarget(targets, value, baseUrl) {
  const target = sameOriginTarget(value, baseUrl);
  if (target) targets.add(target);
}

function canonicalReferenceTarget(target) {
  const pathname = decodeURIComponent(new URL(target, origin).pathname);
  return pathname.startsWith("/wcda-assets/")
    ? pathname.slice("/wcda-assets".length)
    : pathname;
}

async function fetchLocal(target) {
  const response = await fetch(new URL(target, origin));
  return { response, body: await response.arrayBuffer() };
}

const pageChecks = [];
const exportParityChecks = [];
const originalNavigationReferences = new Set();
const originalResourceReferences = new Set();
try {
  for (const pageFile of pageFiles) {
    const hostingerPath = path.join(outputRoot, pageFile);
    const [hostingerHtml, vercelHtml] = await Promise.all([
      readFile(hostingerPath, "utf8"),
      readFile(vercelPagePath(pageFile), "utf8"),
    ]);
    const [hostingerFacts, vercelFacts] = [pageFacts(await checkAssetVersions(hostingerHtml)), pageFacts(vercelHtml, true)];
    exportParityChecks.push({
      page: pageFile,
      textMatches: hostingerFacts.textSha256 === vercelFacts.textSha256,
      semanticCountsMatch: comparedTags.every(
        (tagName) => hostingerFacts.counts[tagName] === vercelFacts.counts[tagName],
      ),
      linksMatch: JSON.stringify(hostingerFacts.links) === JSON.stringify(vercelFacts.links),
      assetsEquivalent: await assetsEquivalent(vercelFacts.assets, hostingerFacts.assets),
    });
  }

  for (const pageFile of originalFiles) {
    const html = await readFile(path.join(referenceRoot, pageFile), "utf8");
    const document = parse(html);
    const pageUrl = new URL(`/${pageFile}`, origin);
    let documentBase = pageUrl;
    collectNodes(document, (node) => {
      if (node.tagName === "base") {
        const href = node.attrs?.find((attribute) => attribute.name === "href")?.value;
        if (href) documentBase = new URL(href, pageUrl);
      }
    });
    collectNodes(document, (node) => {
      if (node.tagName === "a") {
        const href = node.attrs?.find((attribute) => attribute.name === "href")?.value;
        const target = sameOriginTarget(href, documentBase);
        if (target) originalNavigationReferences.add(canonicalReferenceTarget(target));
      }
      for (const attributeName of [
        "src",
        "poster",
        "data-background",
        "data-bg",
        "data-image-src",
      ]) {
        const value = node.attrs?.find((attribute) => attribute.name === attributeName)?.value;
        const target = sameOriginTarget(value, documentBase);
        if (target) originalResourceReferences.add(canonicalReferenceTarget(target));
      }
    });
  }

  for (const file of manifest.files.filter((entry) => entry.path.toLowerCase().endsWith(".css"))) {
    const css = await readFile(path.join(referenceRoot, file.path), "utf8");
    const stylesheetUrl = new URL(`/wcda-assets/${file.path}`, origin);
    for (const match of css.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)) {
      const target = sameOriginTarget(match[2].trim(), stylesheetUrl);
      if (target) originalResourceReferences.add(canonicalReferenceTarget(target));
    }
  }

  for (const pageFile of pageFiles) {
    const target = pageFile === "index.html" ? "/" : `/${pageFile}`;
    const { response, body } = await fetchLocal(target);
    pageChecks.push({
      page: pageFile,
      status: response.status,
      contentType: response.headers.get("content-type"),
    });
    if (!response.ok) continue;

    const document = parse(Buffer.from(body).toString("utf8"));
    const pageUrl = new URL(target, origin);
    let documentBase = pageUrl;
    collectNodes(document, (node) => {
      if (node.tagName === "base") {
        const href = node.attrs?.find((attribute) => attribute.name === "href")?.value;
        if (href) documentBase = new URL(href, pageUrl);
      }
    });

    collectNodes(document, (node) => {
      if (node.tagName === "a") {
        const href = node.attrs?.find((attribute) => attribute.name === "href")?.value;
        addTarget(navigationTargets, href, documentBase);
      }
      if (node.tagName === "link") {
        const rel = node.attrs?.find((attribute) => attribute.name === "rel")?.value ?? "";
        const href = node.attrs?.find((attribute) => attribute.name === "href")?.value;
        if (/\b(stylesheet|icon|preload|modulepreload)\b/i.test(rel)) {
          addTarget(resourceTargets, href, documentBase);
        }
      }
      for (const attributeName of [
        "src",
        "poster",
        "data-background",
        "data-bg",
        "data-image-src",
      ]) {
        const value = node.attrs?.find((attribute) => attribute.name === attributeName)?.value;
        addTarget(resourceTargets, value, documentBase);
      }
    });
  }

  const navigationChecks = await Promise.all(
    [...navigationTargets].map(async (target) => {
      const { response } = await fetchLocal(target);
      return { target, status: response.status };
    }),
  );

  const resourceChecks = [];
  const pendingResources = [...resourceTargets];
  const checkedResources = new Set();
  while (pendingResources.length > 0) {
    const batch = pendingResources.splice(0, 16).filter((target) => !checkedResources.has(target));
    for (const target of batch) checkedResources.add(target);
    const results = await Promise.all(batch.map(async (target) => {
      const result = await fetchLocal(target);
      return { target, ...result };
    }));

    for (const { target, response, body } of results) {
      resourceChecks.push({ target, status: response.status });
      if (!response.ok || !target.toLowerCase().split("?")[0].endsWith(".css")) continue;

      const stylesheetUrl = new URL(target, origin);
      const css = Buffer.from(body).toString("utf8");
      for (const match of css.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)) {
        const nestedTarget = sameOriginTarget(match[2].trim(), stylesheetUrl);
        if (nestedTarget) pendingResources.push(nestedTarget);
      }
    }
  }

  async function classifyFailures(checks, references, kind) {
    const inherited = [];
    const unexpected = [];
    for (const check of checks.filter((result) => result.status !== 200)) {
      const canonicalTarget = canonicalReferenceTarget(check.target);
      const sourcePath = path.resolve(referenceRoot, `.${canonicalTarget}`);
      const insideReference = sourcePath.startsWith(`${referenceRoot}${path.sep}`);
      let sourceExists = true;
      if (insideReference) {
        try {
          await access(sourcePath);
        } catch (error) {
          if (error.code === "ENOENT" || error.code === "ENOTDIR") sourceExists = false;
          else throw error;
        }
      }

      const failure = {
        kind,
        target: check.target,
        status: check.status,
        originalReference: references.has(canonicalTarget),
        originalSourceExists: sourceExists,
        sourceFile: insideReference ? path.relative(projectRoot, sourcePath) : null,
      };
      if (failure.originalReference && !sourceExists) inherited.push(failure);
      else unexpected.push(failure);
    }
    return { inherited, unexpected };
  }

  const [navigationFailures, resourceFailures] = await Promise.all([
    classifyFailures(navigationChecks, originalNavigationReferences, "navigation"),
    classifyFailures(resourceChecks, originalResourceReferences, "resource"),
  ]);
  const report = {
    generatedAt: new Date().toISOString(),
    outputDirectory: "out-hostinger",
    server: { host: "127.0.0.1", port: address.port },
    summary: {
      pages: pageChecks.length,
      pagesOk: pageChecks.filter((page) => page.status === 200).length,
      pagesHtml: pageChecks.filter((page) => page.contentType?.includes("text/html")).length,
      vercelParityPages: exportParityChecks.filter(
        (page) =>
          page.textMatches &&
          page.semanticCountsMatch &&
          page.linksMatch &&
          page.assetsEquivalent,
      ).length,
      navigationTargets: navigationChecks.length,
      navigationOk: navigationChecks.filter((target) => target.status === 200).length,
      navigationKnownOriginalDefects: navigationFailures.inherited.length,
      resourceTargets: resourceChecks.length,
      resourcesOk: resourceChecks.filter((resource) => resource.status === 200).length,
      resourceKnownOriginalDefects: resourceFailures.inherited.length,
    },
    pages: pageChecks,
    vercelParity: exportParityChecks,
    knownOriginalDefects: [...navigationFailures.inherited, ...resourceFailures.inherited],
    unexpectedNavigationFailures: navigationFailures.unexpected,
    unexpectedResourceFailures: resourceFailures.unexpected,
  };

  await mkdir(path.dirname(evidencePath), { recursive: true });
  await writeFile(evidencePath, `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(report.summary));

  assert.equal(report.summary.pages, pageFiles.length, "Expected all pages to be served");
  assert.equal(report.summary.pagesOk, pageFiles.length, "Every page must return HTTP 200");
  assert.equal(report.summary.pagesHtml, pageFiles.length, "Every page must return HTML");
  assert.equal(report.summary.vercelParityPages, pageFiles.length, "Hostinger and Vercel page content must match");
  assert.equal(report.unexpectedNavigationFailures.length, 0, "Unexpected local navigation failures");
  assert.equal(report.unexpectedResourceFailures.length, 0, "Unexpected local resource failures");
} finally {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
}
