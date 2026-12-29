// Vercel entry point for the enquiry form. The logic is in lib/enquiry.js.
import { handleEnquiry } from "../lib/enquiry.js";

export async function POST(request) {
  return handleEnquiry(request, process.env.RESEND_API_KEY);
}
