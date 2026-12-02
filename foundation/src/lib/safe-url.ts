/**
 * Pure URL checks shared by the client and the server. No Node APIs here, so
 * the auth form can import it. DNS-based checks live in webhook.ts.
 */

/**
 * A same-origin path to send the user to after sign-in, or null.
 * Rejects absolute URLs, protocol-relative `//host`, and `/\host`, which
 * browsers treat as another origin. Stops `?next=https://evil.example`.
 */
export function safeNextPath(value: string | null | undefined): string | null {
  if (!value) return null;
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return null;
  if (/[\u0000-\u001f\u007f]/.test(value)) return null;
  return value;
}

/** True for IPv4/IPv6 literals in loopback, private, link-local, CGNAT, or otherwise non-public ranges. */
export function isPrivateAddress(address: string): boolean {
  const ip = address.replace(/^\[|\]$/g, "").toLowerCase();
  const mapped = ip.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
  if (mapped) return isPrivateAddress(mapped[1]);

  const v4 = ip.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (v4) {
    const [a, b] = [Number(v4[1]), Number(v4[2])];
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 198 && (b === 18 || b === 19)) ||
      a >= 224
    );
  }

  if (ip.includes(":")) {
    return (
      ip === "::" ||
      ip === "::1" ||
      ip.startsWith("fc") ||
      ip.startsWith("fd") ||
      ip.startsWith("fe8") ||
      ip.startsWith("fe9") ||
      ip.startsWith("fea") ||
      ip.startsWith("feb") ||
      ip.startsWith("ff")
    );
  }
  return false;
}

/**
 * Why a user-supplied webhook URL is not acceptable, or null when it is.
 * Production requires https and a public hostname. In development, http and
 * localhost are allowed so a local receiver can be tested.
 */
export function webhookUrlProblem(raw: string, options: { allowLocal?: boolean } = {}): string | null {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return "Enter a full URL, starting with https://.";
  }
  if (url.username || url.password) return "Remove the username and password from the webhook URL.";
  if (options.allowLocal) {
    return url.protocol === "https:" || url.protocol === "http:" ? null : "The webhook URL must start with https://.";
  }
  if (url.protocol !== "https:") return "The webhook URL must start with https://.";
  const host = url.hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) {
    return "The webhook URL must be a public address.";
  }
  if (isPrivateAddress(host)) return "The webhook URL must be a public address.";
  return null;
}
