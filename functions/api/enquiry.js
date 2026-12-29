// Cloudflare Pages entry point for the enquiry form. The logic is in lib/enquiry.js.
import { handleEnquiry } from "../../lib/enquiry.js";

export async function onRequestPost({ request, env }) {
  return handleEnquiry(request, env.RESEND_API_KEY);
}
