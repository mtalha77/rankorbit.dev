type JsonLdProps = {
  data: readonly Record<string, unknown>[] | Record<string, unknown>[];
};

export function JsonLd({ data }: JsonLdProps) {
  return (
    <>
      {data.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
