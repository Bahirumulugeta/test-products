import { QueryClient } from "@tanstack/react-query";

import { defaultQueryClientOptions } from "@/lib/query/query-config";

export function createQueryClient(): QueryClient {
  return new QueryClient(defaultQueryClientOptions);
}
