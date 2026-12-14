import assert from "node:assert/strict";
import fs from "node:fs";
const dataUrl = text => "data:text/javascript;base64," + Buffer.from(text).toString("base64");
const mock = dataUrl(`export default {createTransport() {return {async sendMail(message) {
  if (message.html || message.to !== 'fixture@example.test') throw new Error("unsafe test path");
  if (message.text.includes('throw fixture')) throw Object.assign(new Error('fixture failure'), { code: 'MOCK' });
  return {accepted: message.text.includes('reject fixture') ? [] : ['fixture@example.test']};
}}}};`);
const source = fs.readFileSync(new URL("../app/api/contact/route.js",import.meta.url),"utf8");
const {POST} = await import(dataUrl(source.replace('"nodemailer"', JSON.stringify(mock))));
const req = (message, email = "sender@example.test") => new Request("https://fixture.example.test/api/contact",{method:"POST",body:JSON.stringify({name:"Fixture",email,subject:"E-commerce",message})});
delete process.env.EMAIL_USER;
assert.equal((await POST(req("valid message"))).status,503);
Object.assign(process.env,{EMAIL_USER:"fixture@example.test",EMAIL_PASS:"fixture",TO_EMAIL:"fixture@example.test"});
assert.equal((await POST(req("test", "invalid"))).status,400);
for (const m of ["throw fixture","reject fixture"]) {
  const r=await POST(req(m));assert.equal(r.status,503);assert.equal((await r.json()).success,false);
}
const success=await POST(req("valid message"));assert.equal(success.status,200);assert.equal((await success.json()).success,true);
console.log("PASS contact confirmation only when test mail is accepted; no emails sent.");
