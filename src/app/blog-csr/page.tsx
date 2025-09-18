"use client";
import { useGetCountriesQuery } from "@/graphql/generated";

export default function CountriesList() {
  const { data, loading, error } = useGetCountriesQuery();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {data?.countries.map((c: any) => (
        <li key={c.code}>{c.name}</li>
      ))}
    </ul>
  );
}
