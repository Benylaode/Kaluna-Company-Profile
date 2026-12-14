type JsonLdProps = {
  id?: string;
  data: unknown;
};

/**
 * Renders an XSS-safe JSON-LD `<script type="application/ld+json">` tag
 * by escaping `<` as `\u003c`.
 */
export default function JsonLd({ id, data }: JsonLdProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
