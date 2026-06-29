import { isServer } from "@tanstack/react-query";

import { createQueryClient } from "@/lib/query/query-client";

let browserQueryClient: ReturnType<typeof createQueryClient> | undefined;

export function getQueryClient() {
  if (isServer) {
    return createQueryClient();
  }

  if (!browserQueryClient) {
    browserQueryClient = createQueryClient();
  }

  return browserQueryClient;
}

export function resetQueryClient() {
  browserQueryClient = undefined;
}
