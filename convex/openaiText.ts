/**
 * Reads the generated text from a raw Responses API body.
 * `output_text` is a convenience field added by the OpenAI SDKs; the REST
 * response used here only carries text inside `output[].content[]`.
 */
export function openaiText(data: any): string {
  if (typeof data?.output_text === "string" && data.output_text.trim()) return data.output_text.trim();
  if (!Array.isArray(data?.output)) return "";
  return data.output
    .flatMap((item: any) => (Array.isArray(item?.content) ? item.content : []))
    .filter((part: any) => part?.type === "output_text")
    .map((part: any) => part.text ?? "")
    .join("")
    .trim();
}
