type JsonLdProps = {
  data: Record<string, unknown>
}

/** Injects a JSON-LD block. Escapes '<' to avoid breaking out of the script tag. */
export default function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
