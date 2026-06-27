const dns = require("node:dns").promises;
const net = require("node:net");
const axios = require("axios");
const { JSDOM } = require("jsdom");
const { Readability } = require("@mozilla/readability");

const MAX_HTML_BYTES = 2 * 1024 * 1024;
const NHK_EASY_AUTH_PROFILE = {
  entity: "none",
  area: "130",
  pref: "13",
  jisx0402: "13101",
  postal: "1000001",
};

function validatePublicHttpUrl(rawUrl) {
  let url;
  try {
    url = new URL(String(rawUrl || "").trim());
  } catch {
    throw new Error("URL is invalid");
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error("Only http and https URLs are supported");
  }

  const hostname = url.hostname.toLowerCase();
  if (
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname === "0.0.0.0" ||
    hostname === "::1"
  ) {
    throw new Error("Local URLs are not allowed");
  }

  const literalIpVersion = net.isIP(hostname);
  if (literalIpVersion && isPrivateAddress(hostname)) {
    throw new Error("Private network URLs are not allowed");
  }

  return url;
}

async function assertPublicHost(url) {
  const records = await dns.lookup(url.hostname, { all: true, verbatim: false });
  if (!records.length) throw new Error("URL host cannot be resolved");
  if (records.some((record) => isPrivateAddress(record.address))) {
    throw new Error("Private network URLs are not allowed");
  }
}

function isPrivateAddress(address) {
  if (net.isIP(address) === 6) {
    const normalized = address.toLowerCase();
    return (
      normalized === "::1" ||
      normalized.startsWith("fc") ||
      normalized.startsWith("fd") ||
      normalized.startsWith("fe80:")
    );
  }

  const parts = address.split(".").map(Number);
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part))) return true;
  const [a, b] = parts;
  return (
    a === 10 ||
    a === 127 ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    a === 0
  );
}

async function fetchReadableArticle(rawUrl) {
  let url = validatePublicHttpUrl(rawUrl);
  if (isNhkEasyUrl(url)) url = canonicalNhkEasyUrl(url);
  await assertPublicHost(url);

  if (isNhkEasyUrl(url)) {
    const html = await fetchNhkEasyHtml(url);
    return extractReadableArticle(html, url.href);
  }

  const response = await axios.get(url.href, {
    responseType: "arraybuffer",
    maxContentLength: MAX_HTML_BYTES,
    maxBodyLength: MAX_HTML_BYTES,
    timeout: 10000,
    headers: {
      Accept: "text/html,application/xhtml+xml",
      "User-Agent": "JPTyping/1.0 Readability Importer",
    },
    validateStatus: (status) => status >= 200 && status < 300,
  });

  const contentType = String(response.headers["content-type"] || "").toLowerCase();
  if (contentType && !contentType.includes("html") && !contentType.includes("xml")) {
    throw new Error("URL did not return an HTML document");
  }

  const html = decodeHtml(response.data, contentType);
  return extractReadableArticle(html, url.href);
}

function decodeHtml(data, contentType) {
  const charset = /charset=([^;\s]+)/i.exec(contentType)?.[1]?.toLowerCase();
  const encoding =
    charset === "shift_jis" || charset === "shift-jis" || charset === "sjis"
      ? "shift_jis"
      : charset === "euc-jp"
        ? "euc-jp"
        : "utf-8";
  try {
    return new TextDecoder(encoding).decode(Buffer.from(data));
  } catch {
    return new TextDecoder("utf-8").decode(Buffer.from(data));
  }
}

function extractReadableArticle(html, rawUrl) {
  const url = validatePublicHttpUrl(rawUrl);
  const dom = new JSDOM(String(html || ""), { url: url.href });
  const nhkEasyArticle = extractNhkEasyArticle(dom.window.document, url);
  if (nhkEasyArticle) return nhkEasyArticle;

  removeReadabilityDistractors(dom.window.document);
  const reader = new Readability(dom.window.document);
  const article = reader.parse();

  if (!article?.textContent?.trim()) {
    throw new Error("Readable article text was not found");
  }

  return {
    title: readableTitle(dom.window.document, article),
    text: cleanArticleText(article.textContent),
    sourceUrl: url.href,
  };
}

function isNhkEasyUrl(url) {
  return (
    ["news.web.nhk", "www3.nhk.or.jp"].includes(url.hostname.toLowerCase()) &&
    /^\/news\/easy\/[^/]+\/[^/]+\.html$/.test(url.pathname)
  );
}

function canonicalNhkEasyUrl(url) {
  if (url.hostname.toLowerCase() !== "www3.nhk.or.jp") return url;
  const canonical = new URL(url.href);
  canonical.hostname = "news.web.nhk";
  return canonical;
}

async function fetchNhkEasyHtml(url) {
  const cookies = [
    cookiePair(
      "consentToUse",
      JSON.stringify({
        status: "optedin",
        entity: NHK_EASY_AUTH_PROFILE.entity,
        area: {
          areaId: NHK_EASY_AUTH_PROFILE.area,
          jisx0402: NHK_EASY_AUTH_PROFILE.jisx0402,
          postal: NHK_EASY_AUTH_PROFILE.postal,
          pref: NHK_EASY_AUTH_PROFILE.pref,
        },
      }),
    ),
  ];
  const authorizeUrl = new URL("/tix/build_authorize", url.origin);
  authorizeUrl.search = new URLSearchParams({
    idp: "r-alaz",
    profileType: "abroad",
    redirect_uri: url.href,
    entity: NHK_EASY_AUTH_PROFILE.entity,
    area: NHK_EASY_AUTH_PROFILE.area,
    pref: NHK_EASY_AUTH_PROFILE.pref,
    jisx0402: NHK_EASY_AUTH_PROFILE.jisx0402,
    postal: NHK_EASY_AUTH_PROFILE.postal,
  }).toString();

  return followNhkEasyAuthRedirects(authorizeUrl.href, cookies, url.href);
}

async function followNhkEasyAuthRedirects(startUrl, cookies, referer) {
  let currentUrl = startUrl;
  for (let i = 0; i < 10; i += 1) {
    const response = await axios.get(currentUrl, {
      responseType: "arraybuffer",
      maxContentLength: MAX_HTML_BYTES,
      maxBodyLength: MAX_HTML_BYTES,
      maxRedirects: 0,
      timeout: 10000,
      headers: {
        Accept: "text/html,application/xhtml+xml,application/json",
        Cookie: cookies.join("; "),
        Referer: referer,
        "User-Agent": "JPTyping/1.0 NHK Easy Importer",
      },
      validateStatus: (status) => status >= 200 && status < 400,
    });
    mergeSetCookies(cookies, response.headers["set-cookie"] || []);
    if (response.status >= 300 && response.status < 400 && response.headers.location) {
      currentUrl = new URL(response.headers.location, currentUrl).href;
      continue;
    }
    const contentType = String(response.headers["content-type"] || "").toLowerCase();
    return decodeHtml(response.data, contentType);
  }

  throw new Error("NHK Easy authorization redirect did not finish");
}

function mergeSetCookies(cookies, setCookies) {
  for (const header of setCookies) {
    const pair = String(header).split(";")[0];
    const name = pair.split("=")[0];
    if (!name) continue;
    const existingIndex = cookies.findIndex((cookie) => cookie.startsWith(`${name}=`));
    if (existingIndex >= 0) {
      cookies[existingIndex] = pair;
    } else {
      cookies.push(pair);
    }
  }
}

function cookiePair(name, value) {
  return `${name}=${encodeURIComponent(value)}`;
}

function removeReadabilityDistractors(document) {
  document.querySelectorAll("dialog, [role='dialog'], [aria-modal='true']").forEach((node) => node.remove());
}

function extractNhkEasyArticle(document, url) {
  if (!isNhkEasyUrl(url)) return null;
  const body = document.querySelector("#js-article-body, .article-body");
  if (!body?.textContent?.trim()) return null;

  const titleNode = document.querySelector(".article-title, article h1, main h1, h1");
  const title = cleanOneLine(textWithoutRuby(titleNode || document));
  const text = cleanArticleText(textWithoutRuby(body));
  if (!text) return null;

  return {
    title,
    text,
    sourceUrl: url.href,
  };
}

function textWithoutRuby(node) {
  const clone = node.cloneNode(true);
  clone.querySelectorAll("rt, rp").forEach((rubyNode) => rubyNode.remove());
  return clone.textContent || "";
}

function readableTitle(document, article) {
  const h1 = document.querySelector("article h1, main h1, h1");
  return cleanOneLine(h1?.textContent || article?.title || document.title || "");
}

function cleanOneLine(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

function cleanArticleText(text) {
  return String(text || "")
    .replace(/\r/g, "\n")
    .replace(/[ \t　]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n")
    .trim();
}

module.exports = {
  extractReadableArticle,
  fetchReadableArticle,
  validatePublicHttpUrl,
};
