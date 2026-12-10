import { isIP } from "node:net";
import { createConfirmationCookie } from "./enquiry-confirmation";
import {
  attributionUrlLimit, callbackSlots, indianMobilePattern, professionalStatuses, trackingKeys, trackingValueLimit,
} from "./enquiry";

const bodyLimit = 12 * 1024;
const windowMs = 60_000;
const perIpLimit = 10;
const instanceLimit = 120;
const scriptTimeoutMs = 12_000;
const phonePattern = new RegExp(`^${indianMobilePattern}$`);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;
const unsafeText = /\p{Cc}/u;

let rateWindow = 0;
let instanceCount = 0;
const requestsByIp = new Map<string, number>();

function reply(status: number, payload: Record<string, unknown>, headers?: Record<string, string>) {
  return Response.json(payload, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function rateLimited(request: Request) {
  const now = Date.now();
  if (now >= rateWindow) {
    rateWindow = now + windowMs;
    instanceCount = 0;
    requestsByIp.clear();
  }
  if (instanceCount >= instanceLimit) return true;
  instanceCount++;

  // Only trust client IP headers on the proxy that sets them.
  const ip = process.env.VERCEL === "1" ? request.headers.get("x-vercel-forwarded-for")?.trim() : undefined;
  if (!ip || !isIP(ip)) return false;
  const count = requestsByIp.get(ip) ?? 0;
  if (count >= perIpLimit) return true;
  requestsByIp.set(ip, count + 1);
  return false;
}

class BodyTooLarge extends Error {}

type UpstreamTrace = {
  postStatus?: number;
  resultStatus?: number;
  redirect?: "apps_script_content" | "same_origin" | "other";
  resultType?: "json" | "html" | "other";
  accepted?: boolean;
  receiptPresent?: boolean;
};

class UpstreamFailure extends Error {
  constructor(readonly code: "redirect_blocked" | "upstream_http_error" | "invalid_json" | "response_too_large") {
    super(code);
  }
}

function logOutcome(code: string, status: number, details: Record<string, unknown> = {}) {
  // The Next development log can serialize console object arguments as {}.
  const line = `[leads] ${JSON.stringify({ code, status, ...details })}`;
  if (status >= 400) console.warn(line);
  else console.info(line);
}

async function readJson(message: Request | Response): Promise<unknown> {
  if (Number(message.headers.get("content-length")) > bodyLimit) throw new BodyTooLarge();
  if (!message.body) throw new SyntaxError("Missing body");

  const reader = message.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > bodyLimit) throw new BodyTooLarge();
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch (error) {
    void reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cleanText(value: unknown, maxLength: number) {
  if (typeof value !== "string" || unsafeText.test(value)) return "";
  const text = value.trim();
  return text.length <= maxLength && !text.startsWith("=") ? text : "";
}

function attributionUrl(value: unknown) {
  const text = cleanText(value, attributionUrlLimit);
  const url = URL.parse(text);
  if (!url || !["http:", "https:"].includes(url.protocol) || url.username || url.password) return "";
  url.hash = "";
  return url.href;
}

function sanitizeAttribution(value: unknown) {
  const source = isRecord(value) ? value : {};
  const attribution: Record<string, string> = {};
  for (const key of trackingKeys) {
    const text = cleanText(source[key], trackingValueLimit);
    if (text) attribution[key] = text;
  }
  for (const key of ["landingPage", "referrer"]) {
    const url = attributionUrl(source[key]);
    if (url) attribution[key] = url;
  }
  return attribution;
}

function readLead(value: unknown) {
  if (!isRecord(value)) return null;

  const name = cleanText(value.name, 120);
  const mobile = cleanText(value.phone, 40);
  const email = cleanText(value.email, 254);
  const status = cleanText(value.status, 40);
  const city = cleanText(value.city, 120);
  const { wantsAdvisorCall, consent } = value;
  const preferredCallTime = wantsAdvisorCall === true ? cleanText(value.preferredCallTime, 40) : "";

  if (!/\p{L}/u.test(name) || !phonePattern.test(mobile) || !emailPattern.test(email)
    || !professionalStatuses.includes(status) || !/\p{L}/u.test(city)
    || typeof wantsAdvisorCall !== "boolean" || consent !== true
    || (wantsAdvisorCall && !callbackSlots.includes(preferredCallTime))) return null;

  return {
    courseId: "civil-judge",
    name,
    phone: mobile.replace(/\D/g, "").slice(-10),
    email,
    status,
    city,
    wantsAdvisorCall,
    preferredCallTime,
    consent,
    attribution: sanitizeAttribution(value.attribution),
  };
}

function configuredEndpoint(scriptUrl: string | undefined) {
  const endpoint = URL.parse(scriptUrl ?? "");
  if (!endpoint || endpoint.username || endpoint.password) return null;
  if (endpoint.protocol === "https:") return endpoint;
  if (endpoint.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(endpoint.hostname)) return endpoint;
  return null;
}

async function sendToScript(endpoint: URL, payload: Record<string, unknown>, signal: AbortSignal, trace: UpstreamTrace) {
  const headers = { Accept: "application/json" };
  let response = await fetch(endpoint, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    redirect: "manual",
    cache: "no-store",
    signal,
  });
  trace.postStatus = response.status;

  // Apps Script ContentService redirects to a separate URL to read the result.
  // Follow that redirect with a GET so the lead and secret are never resent.
  if ([301, 302, 303].includes(response.status)) {
    const location = response.headers.get("location");
    const target = location && URL.parse(location, endpoint);
    trace.redirect = target && target.origin === "https://script.googleusercontent.com"
      ? "apps_script_content"
      : target && target.origin === endpoint.origin ? "same_origin" : "other";
    await response.body?.cancel();
    if (!target || target.username || target.password
      || (target.origin !== endpoint.origin && target.origin !== "https://script.googleusercontent.com")) {
      throw new UpstreamFailure("redirect_blocked");
    }
    response = await fetch(target, { headers, redirect: "error", cache: "no-store", signal });
  }
  trace.resultStatus = response.status;
  const resultType = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  trace.resultType = resultType === "application/json" ? "json" : resultType === "text/html" ? "html" : "other";

  if (!response.ok) {
    await response.body?.cancel();
    if (response.status === 409) return { duplicate: true };
    throw new UpstreamFailure("upstream_http_error");
  }

  try {
    return await readJson(response);
  } catch (error) {
    if (signal.aborted) throw error;
    throw new UpstreamFailure(error instanceof BodyTooLarge ? "response_too_large" : "invalid_json");
  }
}

function rejectionReason(result: Record<string, unknown>) {
  // The script controls these strings. Log only fixed classifications, never raw messages.
  const description = [result.error, result.code, result.message, result.reason]
    .filter((value): value is string => typeof value === "string")
    .join(" ");
  if (/token|unauthori[sz]ed|forbidden|invalid secret/i.test(description)) return "authentication_rejected";
  if (/callback|preferred.?call.?time|time slot/i.test(description)) return "callback_rejected";
  if (/sheet|tab not found/i.test(description)) return "spreadsheet_error";
  if (/unable to save enquiry/i.test(description)) return "unable_to_save_enquiry";
  if (/validation|required|invalid|missing/i.test(description)) return "validation_rejected";
  return "script_rejected";
}

export async function handleLead(request: Request, config: { scriptUrl?: string; token?: string }) {
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);
  // Next can normalize the request URL to localhost, even when the browser used 127.0.0.1.
  const host = request.headers.get("host") ?? requestUrl.host;
  const forwardedProtocol = process.env.VERCEL === "1" ? request.headers.get("x-forwarded-proto") : null;
  const protocol = forwardedProtocol ? `${forwardedProtocol}:` : requestUrl.protocol;
  const expectedOrigin = URL.parse(`${protocol}//${host}`)?.origin;
  if (request.headers.get("sec-fetch-site") === "cross-site" || (origin && origin !== expectedOrigin)) {
    logOutcome("origin_rejected", 403);
    return reply(403, { error: "This enquiry must be submitted from the course page." });
  }
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return reply(415, { error: "Expected an enquiry in JSON format." });
  }
  if (rateLimited(request)) {
    return reply(429, { error: "Too many enquiry attempts. Please try again in a minute." }, { "Retry-After": "60" });
  }

  let input: unknown;
  try {
    input = await readJson(request);
  } catch (error) {
    if (error instanceof BodyTooLarge) return reply(413, { error: "This enquiry is too large. Please shorten the details and try again." });
    return reply(400, { error: "We couldn’t read those enquiry details. Please try again." });
  }

  const lead = readLead(input);
  if (!lead) {
    logOutcome("local_validation_rejected", 400);
    return reply(400, { error: "Please check your contact details, consent and preferred callback time." });
  }

  const endpoint = configuredEndpoint(config.scriptUrl);
  const { token } = config;
  if (!endpoint || !token) {
    logOutcome("missing_or_invalid_configuration", 503, { endpointConfigured: !!endpoint, tokenConfigured: !!token });
    return reply(503, { error: "We couldn’t send your enquiry right now. Please try again later." });
  }

  const signal = AbortSignal.timeout(scriptTimeoutMs);
  const trace: UpstreamTrace = {};
  const sent = {
    courseId: lead.courseId,
    wantsAdvisorCall: lead.wantsAdvisorCall,
    callbackSlotNumber: lead.wantsAdvisorCall ? callbackSlots.indexOf(lead.preferredCallTime) + 1 : null,
    consent: lead.consent,
  };
  let failure = "unexpected_response_schema";
  try {
    const result = await sendToScript(endpoint, { ...lead, token }, signal, trace);
    if (isRecord(result)) {
      if (typeof result.accepted === "boolean") trace.accepted = result.accepted;
      trace.receiptPresent = typeof result.receiptId === "string" && !!result.receiptId.trim();
      const duplicate = result.duplicate === true
        || (typeof result.code === "string" && /^duplicate(?:_submission|_lead)?$/i.test(result.code));
      if (duplicate) {
        logOutcome("duplicate", 409, { ...sent, ...trace });
        return reply(409, { duplicate: true });
      }
      const receiptId = cleanText(result.receiptId, 128);
      if (result.accepted === true && /^[a-z0-9][a-z0-9._:-]*$/i.test(receiptId)) {
        logOutcome("confirmed", 200, { ...sent, ...trace });
        return reply(200, { accepted: true }, {
          "Set-Cookie": createConfirmationCookie(token, protocol === "https:"),
        });
      }
      if (result.accepted === true) failure = "missing_or_invalid_receipt";
      else if (result.accepted === false) failure = rejectionReason(result);
    }
  } catch (error) {
    if (signal.aborted) {
      logOutcome("upstream_timeout", 504, { ...sent, ...trace });
      return reply(504, { error: "We couldn’t confirm your enquiry in time. Please try again shortly." });
    }
    failure = error instanceof UpstreamFailure ? error.code : "upstream_network_error";
  }

  logOutcome(failure, 502, { ...sent, ...trace });
  return reply(502, { error: "We couldn’t confirm your enquiry. Please try again shortly." });
}
