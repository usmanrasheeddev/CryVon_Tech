"use client";
import { useEffect, useRef, useState } from "react";
import { getBackendUrl } from "../lib/getBackendUrl";
import { trackEvent } from "../lib/analytics";
const services = {
  web: "Website / e-commerce",
  software: "Custom software",
  ai: "AI & automation",
  other: "Help me decide",
};
export default function Contact() {
  const [step, setStep] = useState(0),
    [form, setForm] = useState({
      service: "",
      name: "",
      email: "",
      subject: "",
      message: "",
      budget: "",
      timeline: "",
      website: "",
    }),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [success, setSuccess] = useState(false);
  const heading = useRef(null),
    started = useRef(false);
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const service = query.get("service");
    if (services[service]) setForm((f) => ({ ...f, service }));
  }, []);
  const change = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const move = (next) => {
    setStep(next);
    setError("");
    trackEvent("form_step", String(next + 1));
    requestAnimationFrame(() => heading.current?.focus());
  };
  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    if (step === 0) {
      if (!form.service) {
        setError("Choose a service so we can guide your inquiry.");
        return;
      }
      move(1);
      return;
    }
    if (step === 1) {
      if (form.message.trim().length < 20) {
        setError("Tell us a little more: at least 20 characters.");
        return;
      }
      move(2);
      return;
    }
    setBusy(true);
    setError("");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        signal: controller.signal,
      });
      const data = await res.json();
      if (!res.ok || data.success !== true)
        throw new Error(data.message || "Your inquiry could not be sent.");
      setSuccess(true);
      trackEvent("form_success", form.service);
      void fetch(`${getBackendUrl()}/track/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      }).catch(() => {});
    } catch (err) {
      setError(
        err.name === "AbortError"
          ? "The request timed out. Delivery is unconfirmed; please contact us directly before trying again."
          : err.message || "Connection failed. Please try again.",
      );
      trackEvent("form_error", form.service);
    } finally {
      clearTimeout(timeout);
      setBusy(false);
    }
  }
  return (
    <div className="shell contact-layout">
      <div>
        <p className="eyebrow">LET’S MAKE SOMETHING MATTER</p>
        <h1>
          A good idea.
          <br />
          <span className="gradient-text">A great start.</span>
        </h1>
        <p className="intro">
          Tell us what you have in mind. We’ll help shape the scope, choose the
          right approach and work out what comes next.
        </p>
        <div className="section">
          <p className="eyebrow">PREFER A CONVERSATION?</p>
          <a
            className="text-link"
            href="https://wa.me/923044993095"
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp_click"
          >
            Chat on WhatsApp ↗
          </a>
          <p className="microcopy">
            <a href="mailto:cryvoncontact@gmail.com">cryvoncontact@gmail.com</a>
            <br />
            <a href="tel:+923044993095">+92 304 4993095</a>
          </p>
        </div>
      </div>
      <div>
        {success ? (
          <div className="success-panel" role="status">
            <p className="eyebrow">INQUIRY SENT</p>
            <h2>Thanks, {form.name.split(" ")[0]}.</h2>
            <p>
              Your project details have been sent to our team. We’ll use the
              email you provided to continue the conversation.
            </p>
            <button
              className="text-link"
              onClick={() => {
                setSuccess(false);
                setStep(0);
                setForm({
                  service: "",
                  name: "",
                  email: "",
                  subject: "",
                  message: "",
                  budget: "",
                  timeline: "",
                  website: "",
                });
              }}
            >
              Start a new inquiry ↗
            </button>
          </div>
        ) : (
          <form
            className="contact-form"
            onSubmit={submit}
            onFocus={() => {
              if (!started.current) {
                started.current = true;
                trackEvent("form_start");
              }
            }}
          >
            <div className="form-progress" aria-label={`Step ${step + 1} of 3`}>
              {[0, 1, 2].map((n) => (
                <span key={n} className={n <= step ? "complete" : ""} />
              ))}
            </div>
            <p className="eyebrow">STEP 0{step + 1} / 03</p>
            <h2 ref={heading} tabIndex={-1} style={{ fontSize: 30 }}>
              {
                [
                  "What are we building?",
                  "Tell us about your idea.",
                  "How can we reach you?",
                ][step]
              }
            </h2>
            <label className="honeypot" aria-hidden="true">
              Website
              <input
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={change}
              />
            </label>
            {step === 0 && (
              <>
                <p className="intro">
                  Pick the closest fit. It’s okay if you’re still exploring.
                </p>
                <div className="choice-grid">
                  {Object.entries(services).map(([key, label]) => (
                    <button
                      type="button"
                      className="choice"
                      aria-pressed={form.service === key}
                      key={key}
                      onClick={() => {
                        setForm({ ...form, service: key });
                        setError("");
                      }}
                    >
                      {label} ↗
                    </button>
                  ))}
                </div>
              </>
            )}
            {step === 1 && (
              <>
                <label className="field">
                  Project idea *
                  <textarea
                    name="message"
                    placeholder="What would you like to build or improve? Who is it for?"
                    required
                    minLength={20}
                    maxLength={5000}
                    value={form.message}
                    onChange={change}
                  />
                </label>
                <label className="field">
                  Budget range (USD, optional)
                  <select name="budget" value={form.budget} onChange={change}>
                    <option value="">Let’s discuss</option>
                    <option>Under $1,000</option>
                    <option>$1,000–$5,000</option>
                    <option>$5,000–$15,000</option>
                    <option>$15,000+</option>
                  </select>
                </label>
                <label className="field">
                  Ideal timeline (optional)
                  <select
                    name="timeline"
                    value={form.timeline}
                    onChange={change}
                  >
                    <option value="">Flexible</option>
                    <option>As soon as possible</option>
                    <option>1–3 months</option>
                    <option>3–6 months</option>
                    <option>Just exploring</option>
                  </select>
                </label>
              </>
            )}
            {step === 2 && (
              <>
                <div className="review-box">
                  <strong>{services[form.service]}</strong>
                  <br />
                  {form.message}
                  <br />
                  {form.budget || "Budget to discuss"} ·{" "}
                  {form.timeline || "Flexible timeline"}
                </div>
                <label className="field">
                  Your name *
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={100}
                    value={form.name}
                    onChange={change}
                  />
                </label>
                <label className="field">
                  Email address *
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    value={form.email}
                    onChange={change}
                  />
                </label>
                <p className="microcopy">
                  We use these details to respond to your inquiry and keep a
                  record in our project inquiry system. Please don’t include
                  passwords or sensitive information.
                </p>
              </>
            )}
            {error && (
              <p className="error-message" role="alert">
                {error}{" "}
                {step === 2 && (
                  <a
                    href="https://wa.me/923044993095"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                    data-track="whatsapp_click"
                  >
                    WhatsApp ↗
                  </a>
                )}
              </p>
            )}
            <div className="form-actions">
              {step > 0 ? (
                <button
                  className="text-link"
                  type="button"
                  disabled={busy}
                  onClick={() => move(step - 1)}
                >
                  ← Back
                </button>
              ) : (
                <span className="microcopy">
                  A few details. A better conversation.
                </span>
              )}
              <button className="button" disabled={busy} type="submit">
                {busy
                  ? "Sending…"
                  : step === 2
                    ? "Send inquiry ↗"
                    : "Continue →"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
