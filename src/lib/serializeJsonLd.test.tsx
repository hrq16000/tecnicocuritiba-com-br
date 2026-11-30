import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { serializeJsonLd } from "./serializeJsonLd";

describe("serializeJsonLd", () => {
  // HTML tokens in the hostile JSON are data, not JSX images.
  const imgOpen = "<" + "img";
  const value = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [{ name: "Curitiba & região", text: `</ScRiPt>${imgOpen} src=x onerror=alert(1)><!--<script>` }],
  };

  it("preserves the schema data and escapes every literal less-than sign", () => {
    const json = serializeJsonLd(value);
    expect(json).not.toContain("<");
    expect(JSON.parse(json)).toEqual(value);
  });

  it("renders a single parseable SSR JSON-LD script with its scope intact", () => {
    const html = renderToStaticMarkup(
      <script type="application/ld+json" data-jsonld-scope="local">{serializeJsonLd(value)}</script>,
    );
    const match = html.match(/^<script type="application\/ld\+json" data-jsonld-scope="local">([\s\S]*)<\/script>$/);
    expect(match).not.toBeNull();
    expect(html).not.toContain(imgOpen);
    expect(JSON.parse(match![1])).toEqual(value);
  });
});
