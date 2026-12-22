// Safely serializes JSON for embedding inside HTML <script type="application/json">
// or <script type="application/ld+json"> tags, preventing </script> breakout and
// HTML/JS line-separator injection.
const ESCAPE_MAP: Record<string, string> = {
  '<': '\\u003c',
  '>': '\\u003e',
  '&': '\\u0026',
  '\u2028': '\\u2028',
  '\u2029': '\\u2029',
};

export function serializeJsonForScript(data: unknown): string {
  return JSON.stringify(data).replace(/[<>&\u2028\u2029]/g, (ch) => ESCAPE_MAP[ch]);
}
