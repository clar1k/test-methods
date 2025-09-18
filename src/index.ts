import { Hono } from "hono";

const app = new Hono()
  .get("/", (c) => {
    return c.text("Hello Hono!");
  })
  .get("/method", (c) => {
    return c.json({ method: c.req.method });
  })
  .post("/method", (c) => {
    return c.json({ method: c.req.method });
  })
  .put("/method", (c) => {
    return c.json({ method: c.req.method });
  })
  .patch("/method", (c) => {
    return c.json({ method: c.req.method });
  })
  .delete("/method", (c) => {
    return c.json({ method: c.req.method });
  });

export default app;
