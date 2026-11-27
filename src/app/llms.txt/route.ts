import { llmsTxt } from "@/lib/llms";

/** /llms.txt: yapay zekâ araçları için site özeti (lib/llms.ts) */
export function GET() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
