// Server-rendered JSON-LD. Lands in the initial HTML so non-JS crawlers
// (GPTBot, PerplexityBot, ClaudeBot, Googlebot) can read it.
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so a value containing "</script>" can't break out of the tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
