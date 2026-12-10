import { handleLead } from "../../../lib/enquiry-server";

export async function POST(request: Request) {
  return handleLead(request, {
    scriptUrl: process.env.GOOGLE_SCRIPT_URL,
    token: process.env.GOOGLE_SCRIPT_SECRET,
  });
}
