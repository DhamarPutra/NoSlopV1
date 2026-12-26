import type { OrderPayload } from "../types";

/**
 * Mock transport until the backend exists (PRD 4.8).
 * Deterministic failure trigger so the error state is testable without flakiness:
 * any name containing "fail" rejects. Replace with a real fetch later.
 */
export async function submitOrder(payload: OrderPayload): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 900));
  if (payload.name.toLowerCase().includes("fail")) {
    throw new Error("submitOrder: mock failure");
  }
}
