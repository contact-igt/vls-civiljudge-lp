import { NextResponse, type NextRequest } from "next/server";
import { confirmationCookieName, confirmationPath, hasValidConfirmation } from "./lib/enquiry-confirmation";

export function proxy(request: NextRequest) {
  const cookie = request.cookies.get(confirmationCookieName)?.value;
  if (!hasValidConfirmation(cookie, process.env.GOOGLE_SCRIPT_SECRET)) {
    const home = request.nextUrl.clone();
    home.pathname = "/";
    home.search = "";
    home.hash = "enquiry";
    const response = NextResponse.redirect(home);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }

  const response = NextResponse.next();
  response.headers.set("Cache-Control", "private, no-store");
  // A HEAD request should not consume the browser's confirmation.
  if (request.method === "GET") {
    response.cookies.set(confirmationCookieName, "", {
      path: confirmationPath,
      maxAge: 0,
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
    });
  }
  return response;
}

export const config = { matcher: "/thank-you" };
