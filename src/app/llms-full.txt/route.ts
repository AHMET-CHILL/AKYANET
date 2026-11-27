import { llmsFullTxt } from "@/lib/llms";

/** /llms-full.txt: yapay zekâ araçları için site özeti (lib/llms.ts) */
export function GET() {
  return new Response(llmsFullTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
