import test from "node:test";
import assert from "node:assert/strict";
import nodemailer from "nodemailer";
import { POST } from "../app/api/contact/route.js";
const valid = {
  name: "Test Visitor",
  email: "test@example.com",
  message: "A sample website project for a small business.",
  service: "web",
};
const req = (value) =>
  new Request("http://localhost/api/contact", {
    method: "POST",
    body: JSON.stringify(value),
  });
test("contact route rejects invalid and oversized requests", async () => {
  assert.equal((await POST(req({ ...valid, email: "invalid" }))).status, 400);
  assert.equal(
    (
      await POST(
        new Request("http://localhost/api/contact", {
          method: "POST",
          body: "x".repeat(12001),
        }),
      )
    ).status,
    413,
  );
});
test("missing email configuration returns unavailable, never success", async () => {
  const saved = process.env.EMAIL_USER;
  delete process.env.EMAIL_USER;
  try {
    const res = await POST(req(valid));
    assert.equal(res.status, 503);
    assert.equal((await res.json()).success, false);
  } finally {
    if (saved !== undefined) process.env.EMAIL_USER = saved;
  }
});
test("SMTP acceptance returns success; SMTP rejection returns a retryable error", async () => {
  const keys = ["EMAIL_USER", "EMAIL_PASS", "TO_EMAIL"];
  const saved = keys.map((k) => process.env[k]);
  const original = nodemailer.createTransport;
  keys.forEach((k) => (process.env[k] = "mock"));
  try {
    let mail;
    nodemailer.createTransport = () => ({
      sendMail: async (value) => {
        mail = value;
      },
    });
    let res = await POST(req({ ...valid, subject: "Storefront" }));
    assert.equal(res.status, 200);
    assert.equal((await res.json()).success, true);
    assert.equal(mail.replyTo, valid.email);
    assert.match(mail.subject, /Storefront/);
    assert.ok(mail.text.includes(valid.message));
    assert.equal(mail.html, undefined);
    nodemailer.createTransport = () => ({
      sendMail: async () => {
        throw new Error("mock failure");
      },
    });
    res = await POST(req(valid));
    assert.equal(res.status, 502);
    assert.equal((await res.json()).success, false);
  } finally {
    nodemailer.createTransport = original;
    keys.forEach((k, i) => {
      if (saved[i] === undefined) delete process.env[k];
      else process.env[k] = saved[i];
    });
  }
});
