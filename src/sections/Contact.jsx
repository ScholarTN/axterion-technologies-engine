import { useState } from "react";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Button from "../components/Button.jsx";
import { company, socials } from "../data/site.js";
import { serviceNames } from "../data/services.js";

const budgets = [
  "Under $2,000",
  "$2,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Not sure yet",
];

const emptyForm = {
  name: "",
  companyName: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  message: "",
  website: "",
};

/** Client-side validation. Returns an object of { field: "error message" }. */
function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.phone && values.phone.trim().length < 6) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!values.service) errors.service = "Please select a service.";
  if (values.message.trim().length < 20) {
    errors.message = "Please tell us a little more (at least 20 characters).";
  }
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  };

  const sendEnquiry = async () => {
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setStatus("");

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();

      if (!response.ok) throw new Error(result.error || "Unable to send enquiry.");

      setStatus("Thank you — your enquiry has been sent. We’ll be in touch shortly.");
      setValues(emptyForm);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to send enquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendEnquiry();
  };

  const field = (name) => `field${errors[name] ? " field--error" : ""}`;

  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal>
          <SectionTitle
            eyebrow="Contact"
            title="Let's Build Something Lasting."
            subtitle="Tell us about your business challenge and we'll come back to you with a clear, honest view of how technology can help."
          />
        </Reveal>

        <div className="contact-grid">
          <Reveal>
            <dl className="contact-details">
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </dd>
              <dt>Location</dt>
              <dd>{company.location}</dd>
              <dt>Website</dt>
              <dd>
                <a href={company.websiteUrl}>{company.website}</a>
              </dd>
              <dt>Follow</dt>
              <dd>
                <div className="contact-socials">
                  {socials.map((social) => (
                    <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                      {social.label}
                    </a>
                  ))}
                </div>
              </dd>
            </dl>
          </Reveal>

          <Reveal delay={120}>
            <form className="form" onSubmit={handleSubmit} noValidate>
              <div className="form__row">
                <div className="field form__honeypot" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    tabIndex="-1"
                    autoComplete="off"
                    value={values.website}
                    onChange={handleChange}
                  />
                </div>
                <div className={field("name")}>
                  <label htmlFor="name">Name *</label>
                  <input
                    id="name"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <span className="field__error" id="name-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="companyName">Company</label>
                  <input
                    id="companyName"
                    name="companyName"
                    value={values.companyName}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form__row">
                <div className={field("email")}>
                  <label htmlFor="email">Email *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <span className="field__error" id="email-error">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className={field("phone")}>
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <span className="field__error">{errors.phone}</span>}
                </div>
              </div>

              <div className="form__row">
                <div className={field("service")}>
                  <label htmlFor="service">Service Needed *</label>
                  <select
                    id="service"
                    name="service"
                    value={values.service}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.service)}
                  >
                    <option value="">Select a service</option>
                    {serviceNames.map((serviceName) => (
                      <option key={serviceName} value={serviceName}>
                        {serviceName}
                      </option>
                    ))}
                  </select>
                  {errors.service && <span className="field__error">{errors.service}</span>}
                </div>

                <div className="field">
                  <label htmlFor="budget">Project Budget</label>
                  <select id="budget" name="budget" value={values.budget} onChange={handleChange}>
                    <option value="">Select a range</option>
                    {budgets.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={field("message")}>
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className="field__error">{errors.message}</span>}
              </div>

              <Button type="submit" variant="primary" withArrow disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Enquiry"}
              </Button>

              <p className="form__note">
                * Required fields.
              </p>
              {status && <p className="form__status" role="status">{status}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
