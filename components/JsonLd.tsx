/**
 * Structured data (schema.org JSON-LD). Search engines and AI assistants
 * read this to understand who we are, what our events are and how pages
 * relate, instead of guessing from the layout.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: all values are our own constants.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
