import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { chatCompletion, OpenRouterError } from "./client";

describe("chatCompletion", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_OPENROUTER_API_KEY", "test-key");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("retries once on a transient 5xx error", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce({ ok: false, status: 502 } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ choices: [{ message: { content: "ok" } }] }),
      } as Response);

    const result = await chatCompletion({
      messages: [{ role: "user", content: "hello" }],
    });

    expect(result.content).toBe("ok");
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it("does not retry client errors", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue({ ok: false, status: 401 } as Response);

    await expect(
      chatCompletion({ messages: [{ role: "user", content: "hello" }] }),
    ).rejects.toThrow(OpenRouterError);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});
