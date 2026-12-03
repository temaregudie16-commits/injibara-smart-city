import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Building2,
  Headphones,
  Sparkles,
} from "lucide-react";

import { api, getApiMessage } from "../api/client.js";
import "../styles/contact-page.css";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const CONTACT_ITEMS = [
  {
    icon: MapPin,
    title: "Our Location",
    value: "Injibara, Amhara Region, Ethiopia",
    description: "Visit the Injibara City Administration.",
    tag: "LOCATION",
    details: "Discover our city's location and administration.",
    style: "location",
  },
  {
    icon: Mail,
    title: "Email Address",
    value: "Official email not configured",
    description: "Official contact details will be published here.",
    tag: "EMAIL SUPPORT",
    details: "Stay connected with the city administration.",
    style: "email",
  },
  {
    icon: Phone,
    title: "Phone Support",
    value: "Official phone not configured",
    description: "Official phone contact details will be published here.",
    tag: "PHONE SUPPORT",
    details: "Find information about official support channels.",
    style: "phone",
  },
  {
    icon: Clock3,
    title: "Office Hours",
    value: "Office schedule not configured",
    description: "Please contact the administration for details.",
    tag: "AVAILABILITY",
    details: "Learn about administration service availability.",
    style: "hours",
  },
];

function ContactInfoCard({ item, index }) {
  const Icon = item.icon;

  return (
    <article className={`contact-visual-card contact-card-${item.style}`}>
      <div className="contact-card-decoration" />
      <div className="contact-card-decoration-small" />

      <div className="contact-card-top">
        <span className="contact-card-number">0{index + 1}</span>

        <div className="contact-card-icon">
          <Icon size={29} strokeWidth={1.7} />
        </div>
      </div>

      <span className="contact-card-label">{item.tag}</span>

      <h3>{item.title}</h3>

      <strong className="contact-card-value">{item.value}</strong>

      <p>{item.details}</p>

      <div className="contact-card-bottom">
        <span>INJIBARA SMART CITY</span>

        <div className="contact-card-arrow">
          <ArrowRight size={17} />
        </div>
      </div>
    </article>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccess("");
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (loading) return;

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    if (
      !payload.name ||
      !payload.email ||
      !payload.subject ||
      !payload.message
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (payload.message.length < 10) {
      setError("Your message must contain at least 10 characters.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await api.post("/contact", payload);

      setSuccess(
        "Your message has been submitted successfully. Thank you for contacting Injibara Smart City.",
      );

      setForm({ ...INITIAL_FORM });
    } catch (requestError) {
      setError(
        getApiMessage(
          requestError,
          "We could not submit your message. Please try again later.",
        ),
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="contact-page">
      {/* HERO SECTION */}

      <section className="contact-hero">
        <div className="contact-hero-background">
          <img
            src="/images/injibara-contact.webp"
            alt="Injibara town in the Amhara Region of Ethiopia"
            className="contact-hero-image"
          />
        </div>

        <div className="contact-hero-overlay" />

        <div className="contact-hero-content">
          <div className="contact-eyebrow">
            <Sparkles size={16} />
            INJIBARA CITY ADMINISTRATION
          </div>

          <span className="contact-hero-small-title">
            CITIZEN COMMUNICATION CENTER
          </span>

          <h1>
            Let's build a<span> smarter Injibara </span>
            together.
          </h1>

          <p>
            Your voice matters. Share your ideas, ask questions, and help us
            create a more connected, efficient, and sustainable city for
            everyone.
          </p>

          <div className="contact-hero-actions">
            <a href="#contact-form" className="contact-hero-button">
              Contact Our Team
              <ArrowRight size={18} />
            </a>

            <a href="#contact-information" className="contact-hero-secondary">
              Explore Contact Information
            </a>
          </div>

          <div className="contact-hero-trust">
            <ShieldCheck size={19} />
            <span>Connecting citizens with better city services</span>
          </div>
        </div>

        <div className="contact-hero-bottom">
          <span>SMART CITY</span>
          <span>•</span>
          <span>CITIZEN FIRST</span>
          <span>•</span>
          <span>CONNECTED COMMUNITY</span>
        </div>
      </section>

      {/* WELCOME SECTION */}

      <section className="contact-welcome">
        <div className="contact-welcome-icon">
          <MessageSquare size={27} />
        </div>

        <div>
          <span className="contact-section-kicker">WE ARE HERE TO LISTEN</span>

          <h2>Your connection to a smarter city.</h2>

          <p>
            Whether you have a question, suggestion, or concern about public
            services, our communication platform provides a convenient way to
            reach the Injibara Smart City team.
          </p>
        </div>
      </section>

      {/* CONTACT INFORMATION */}

      <section className="contact-content" id="contact-information">
        <div className="contact-section-heading">
          <span className="contact-section-kicker">GET IN TOUCH</span>

          <h2>Contact Information</h2>

          <p>
            Find the information you need to connect with the Injibara City
            Administration.
          </p>
        </div>

        <div className="contact-info-grid">
          {CONTACT_ITEMS.map((item, index) => (
            <ContactInfoCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </section>

      {/* CONTACT FORM SECTION */}

      <section className="contact-main-section" id="contact-form">
        <div className="contact-form-layout">
          <aside className="contact-form-intro">
            <span className="contact-section-kicker">LET'S TALK</span>

            <h2>
              How can we
              <span> help you?</span>
            </h2>

            <p>
              Send us your message. Your feedback helps us understand community
              needs and improve the quality of city services.
            </p>

            <div className="contact-intro-divider" />

            <div className="contact-promise">
              <div className="contact-promise-icon">
                <CheckCircle2 size={19} />
              </div>

              <div>
                <strong>Citizen-focused communication</strong>
                <span>We value your questions and suggestions.</span>
              </div>
            </div>

            <div className="contact-promise">
              <div className="contact-promise-icon">
                <ShieldCheck size={19} />
              </div>

              <div>
                <strong>Validated submissions</strong>
                <span>Required information is checked before submission.</span>
              </div>
            </div>

            <div className="contact-promise">
              <div className="contact-promise-icon">
                <Headphones size={19} />
              </div>

              <div>
                <strong>Connected support</strong>
                <span>Your message is sent to our contact service.</span>
              </div>
            </div>

            <div className="contact-intro-footer">
              <Building2 size={19} />
              <span>Injibara City Administration</span>
            </div>
          </aside>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-title">
              <div>
                <span className="contact-section-kicker">SEND AN ENQUIRY</span>

                <h3>Send us a message</h3>

                <p>Complete the form below. All fields are required.</p>
              </div>

              <div className="contact-form-title-icon">
                <Send size={22} />
              </div>
            </div>

            {success && (
              <div
                className="contact-alert contact-alert-success"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 size={20} />
                <span>{success}</span>
              </div>
            )}

            {error && (
              <div
                className="contact-alert contact-alert-error"
                role="alert"
                aria-live="assertive"
              >
                <span>{error}</span>
              </div>
            )}

            <div className="contact-input-row">
              <label>
                Full Name <span>*</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                  maxLength={120}
                />
              </label>

              <label>
                Email Address <span>*</span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  maxLength={254}
                />
              </label>
            </div>

            <label>
              Message Subject <span>*</span>
              <input
                type="text"
                name="subject"
                placeholder="What would you like to discuss?"
                value={form.subject}
                onChange={handleChange}
                required
                maxLength={160}
              />
            </label>

            <label>
              Your Message <span>*</span>
              <textarea
                name="message"
                placeholder="Write your message, question, suggestion, or concern here..."
                value={form.message}
                onChange={handleChange}
                required
                minLength={10}
                maxLength={3000}
                rows={6}
              />
            </label>

            <div className="contact-character-count">
              <span>{form.message.length} / 3000 characters</span>
              <span>Minimum 10 characters</span>
            </div>

            <div className="contact-form-footer">
              <div className="contact-form-security">
                <ShieldCheck size={17} />
                <span>Secure message submission</span>
              </div>

              <button type="submit" disabled={loading} aria-busy={loading}>
                {loading ? "Sending Message..." : "Submit Message"}
                <Send size={17} />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* BOTTOM CALL TO ACTION */}

      <section className="contact-bottom-cta">
        <div className="contact-bottom-cta-icon">
          <MessageSquare size={26} />
        </div>

        <div>
          <span>YOUR VOICE. YOUR CITY. OUR FUTURE.</span>

          <h2>Let's make Injibara better together.</h2>

          <p>
            Every suggestion brings us one step closer to a smarter, more
            responsive city.
          </p>
        </div>

        <a href="#contact-form">
          Send Feedback
          <ArrowRight size={18} />
        </a>
      </section>
    </main>
  );
}
