export function JsonLd({ data }: { data: Record<string, unknown> }) {
    // Keep embedded text such as </script> inside the JSON payload.
    const json = JSON.stringify(data).replace(/</g, "\\u003c");
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
