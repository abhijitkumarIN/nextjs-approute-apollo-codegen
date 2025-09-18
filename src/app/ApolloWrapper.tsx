// app/ApolloWrapper.tsx
"use client"; // Mark as Client Component

import { ApolloProvider } from "@apollo/client/react";
import { makeClient } from "@/lib/apollo-client";
export function ApolloWrapper({ children }: { children: React.ReactNode }) {
  return <ApolloProvider client={makeClient()}>{children}</ApolloProvider>;
}