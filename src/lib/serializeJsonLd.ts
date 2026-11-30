/** Serialize structured data for an HTML script text node without permitting script termination. */
export function serializeJsonLd(value: object): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
