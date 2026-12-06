// JSON for a <script type="application/ld+json">: "<" is escaped so the text can never close the tag.
export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c")
