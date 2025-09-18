// src/lib/apollo-client.ts

import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

export function makeClient() {
  return new ApolloClient({
    link: new HttpLink({ uri: "https://countries.trevorblades.com/graphql" }),
    cache: new InMemoryCache(),
  });
}
