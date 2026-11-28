import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { POST } from "./route";
import { NextRequest } from "next/server";

describe("API /api/roast activityId handling", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const createRequest = (body: unknown) => {
    const req = new NextRequest("http://localhost:3000/api/roast", {
      method: "POST",
      body: JSON.stringify(body),
    });
    req.cookies.set("strava_access_token", "token");
    return req;
  };

  it.each([
    ["a number", 12345],
    ["a non-numeric string", "12a45"],
    ["an empty string", ""],
    ["missing", undefined],
  ])("rejects an activityId that is %s", async (_, activityId) => {
    const res = await POST(createRequest({ activityId }));

    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("passes a 64-bit activityId to Strava without losing precision", async () => {
    fetchMock.mockResolvedValue({ ok: false });

    await POST(createRequest({ activityId: "9007199254740993" }));

    expect(fetchMock).toHaveBeenCalledWith(
      "https://www.strava.com/api/v3/activities/9007199254740993",
      expect.any(Object),
    );
  });
});
