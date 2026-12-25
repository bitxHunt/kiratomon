import request from "supertest";
import { expect, test } from "vitest";
import app from "@/app.js";

test("health check answers OK", async () => {
  const res = await request(app).get("/api/health");

  expect(res.status).toBe(200);
  expect(res.body).toEqual({ success: true, message: "OK" });
});
