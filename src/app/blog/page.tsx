// src/app/blog/page.tsx
import { makeClient } from "@/lib/apollo-client";
import { GetCountriesDocument } from "@/graphql/generated";

export default async function BlogPage() {
  const client = makeClient();
  const { data } = await client.query({ query: GetCountriesDocument });

  return (
    <ul>
      {data.countries.map((c: any) => (
        <li key={c.code}>{c.name}</li>
      ))}
    </ul>
  );
}
