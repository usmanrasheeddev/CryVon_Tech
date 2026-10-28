import test from "node:test";
import assert from "node:assert/strict";
import { validateContact } from "../app/lib/contactValidation.mjs";
const valid = {
  name: "Test Visitor",
  email: "test@example.com",
  message: "A sample website project for a small business.",
  service: "web",
};
test("accepts and normalizes a valid inquiry", () => {
  const result = validateContact({ ...valid, name: " Test Visitor " });
  assert.equal(result.data.name, "Test Visitor");
});
test("rejects invalid email and header injection", () => {
  for (const email of [
    "invalid",
    "person@example.com\r\nBcc: other@example.com",
  ])
    assert.ok(validateContact({ ...valid, email }).error);
  assert.ok(
    validateContact({ ...valid, subject: "Hello\r\nBcc: other@example.com" })
      .error,
  );
});
test("rejects malformed input, large fields and short descriptions", () => {
  for (const value of [
    null,
    [],
    { ...valid, name: 22 },
    { ...valid, message: "x".repeat(5001) },
    { ...valid, message: "short" },
  ])
    assert.ok(validateContact(value).error);
});
test("rejects honeypot submissions", () =>
  assert.ok(validateContact({ ...valid, website: "spam.example" }).error));
test("preserves plain text without interpreting it as HTML", () =>
  assert.equal(
    validateContact({
      ...valid,
      message: '<script>alert("test")</script> project inquiry',
    }).data.message,
    '<script>alert("test")</script> project inquiry',
  ));
