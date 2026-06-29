import { getApiErrorMessage } from "@/lib/axios";

export function getErrorMessage(
  error: unknown,
  fallback = "Something went wrong.",
): string {
  return getApiErrorMessage(error, fallback);
}
