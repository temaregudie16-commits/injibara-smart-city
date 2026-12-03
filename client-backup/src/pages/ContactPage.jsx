import { useState } from "react";
import { CheckCircle2, CircleAlert, Mail, MessageSquareText, Send } from "lucide-react";
import { api, getApiMessage } from "../api/client.js";

const emptyForm = { name: "", email: "", subject: "", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await api.post("/contact", form);
      setSubmitted(true);
      setForm(emptyForm);
    } catch (requestError) {
      setError(getApiMessage(requestError, "Your message could not be sent."));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page-content-wrap public-page">
      <div className="page-eyebrow">CONTACT</div><div className="page-heading-line contact-title"><div><h1 className="page-title">Talk to the city platform team.</h1><p className="page-subtitle">Send a question or share feedback about this service workspace.</p></div></div>
      <div className="contact-layout">
        <aside className="contact-aside"><span className="contact-icon"><MessageSquareText size={22} /></span><h2>How can we help?</h2><p>Use the form to send a message to the platform team. Please do not include passwords or sensitive personal information.</p><div className="contact-detail"><Mail size={17} /><span><strong>Municipal service desk</strong><small>Messages are recorded for follow-up</small></span></div><div className="contact-image" role="img" aria-label="Illustration of a highland town" /></aside>
        <section className="contact-form-card">
          {submitted ? <div className="contact-success"><span><CheckCircle2 size={26} /></span><h2>Message received</h2><p>Your message has been submitted to the platform team.</p><button className="button-secondary" onClick={() => setSubmitted(false)}>Send another message</button></div> : <form className="record-form" onSubmit={submit}>
            <div><span className="section-kicker">SEND A MESSAGE</span><h2>Contact the team</h2><p>Fields marked with * are required.</p></div>
            <label>Your name *<input required maxLength={120} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
            <label>Email address *<input required type="email" maxLength={254} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
            <label>Subject *<input required maxLength={160} value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} /></label>
            <label>Message *<textarea required rows="5" maxLength={3000} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} /></label>
            <div className="character-count">{form.message.length}/3000</div>
            {error && <div className="form-error"><CircleAlert size={15} />{error}</div>}
            <button className="button-primary" type="submit" disabled={submitting}>{submitting ? <><span className="button-spinner" /> Sending…</> : <>Submit message <Send size={15} /></>}</button>
          </form>}
        </section>
      </div>
      <p className="contact-footnote">For immediate city-service issues, use your local administration’s established reporting channels.</p>
    </div>
  );
}
