import { it, expect } from "bun:test";
import { testClient } from "hono/testing";
import app from "..";

const client = testClient(app);

const methods = ["GET", "POST", "PUT", "PATCH", "DELETE"] as const;

methods.forEach((method) => {
  it(`returns the called method for ${method}`, async () => {
    const formattedMethod =
      `$${method.toLowerCase()}` as keyof (typeof client)["method"];
    const res = await client.method[formattedMethod]();
    // @ts-ignore
    expect(res.ok).toBe(true);

    // @ts-ignore
    const data = await res.json();
    expect(data).toEqual({ method });
  });
});
