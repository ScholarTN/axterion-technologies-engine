import { useEffect, useRef, useState } from "react";
import Arrow from "./Arrow.jsx";
import { company } from "../data/site.js";
import { findService, services } from "../data/services.js";
import { isStaticPreview } from "../lib/site-build";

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

/** Returns an object of { field: "error message" }, in the order fields appear. */
function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter an email address in the format name@example.com.";
  }
  if (values.phone.trim() && values.phone.replace(/\D/g, "").length < 6) {
    errors.phone = "Enter a full phone number, or leave this blank.";
  }
  if (!values.service) errors.service = "Select a service.";
  if (values.message.trim().length < 20) {
    errors.message = "Tell us a little more, in at least 20 characters.";
  }
  return errors;
}

/** The enquiry as a ready-to-send email, for the preview without a server. */
function enquiryEmail(values) {
  const lines = [
    ["Name", values.name],
    ["Company", values.companyName],
    ["Email", values.email],
    ["Phone", values.phone],
    ["Service", values.service],
    ["Budget", values.budget],
  ]
    .filter(([, value]) => value.trim())
    .map(([label, value]) => `${label}: ${value.trim()}`);
  const subject = encodeURIComponent(`Website enquiry: ${values.service}`);
  const body = encodeURIComponent(`${lines.join("\r\n")}\r\n\r\n${values.message.trim()}`);
  return `mailto:${company.email}?subject=${subject}&body=${body}`;
}

/** Label, control and error message. `control` receives the shared props. */
function Field({ name, label, required, error, children }) {
  return (
    <div className={`field${error ? " field--error" : ""}`}>
      <label htmlFor={name}>
        {label}
        {!required && <span> (optional)</span>}
      </label>
      {children}
      {error && (
        <p className="field__error" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm({ serviceId }) {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const formRef = useRef(null);
  const sending = status.state === "sending";

  // After mounting, because a prerendered page does not know which service was linked.
  useEffect(() => {
    const service = findService(serviceId)?.title;
    if (service) setValues((previous) => ({ ...previous, service }));
  }, [serviceId]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    const [firstInvalid] = Object.keys(nextErrors);
    if (firstInvalid) {
      setStatus({ state: "idle", message: "" });
      formRef.current?.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    if (isStaticPreview) {
      window.location.href = enquiryEmail(values);
      setStatus({
        state: "sent",
        message: `Your email app should open with the enquiry. Press send there to finish, or write to ${company.email}.`,
      });
      return;
    }

    setStatus({ state: "sending", message: "" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus({ state: "error", message: result.error || "Your enquiry was not sent." });
        return;
      }
      setValues(emptyForm);
      setStatus({ state: "sent", message: "Thank you. Your enquiry has been sent." });
    } catch {
      setStatus({
        state: "error",
        message: "Your enquiry was not sent. Check your connection and try again.",
      });
    }
  };

  const control = (name, required = false) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    "aria-required": required || undefined,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form ref={formRef} className="form" onSubmit={handleSubmit} noValidate>
      <div className="form__trap" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input {...control("website")} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form__row">
        <Field name="name" label="Name" required error={errors.name}>
          <input {...control("name", true)} autoComplete="name" maxLength={120} />
        </Field>
        <Field name="companyName" label="Company">
          <input {...control("companyName")} autoComplete="organization" maxLength={160} />
        </Field>
      </div>

      <div className="form__row">
        <Field name="email" label="Email" required error={errors.email}>
          <input {...control("email", true)} type="email" autoComplete="email" maxLength={254} />
        </Field>
        <Field name="phone" label="Phone" error={errors.phone}>
          <input {...control("phone")} type="tel" autoComplete="tel" maxLength={40} />
        </Field>
      </div>

      <div className="form__row">
        <Field name="service" label="Service needed" required error={errors.service}>
          <select {...control("service", true)}>
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.id}>{service.title}</option>
            ))}
          </select>
        </Field>
        <Field name="budget" label="Project budget (USD)">
          <select {...control("budget")}>
            <option value="">Select a range</option>
            {budgets.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        name="message"
        label="What would you like to build or fix?"
        required
        error={errors.message}
      >
        <textarea {...control("message", true)} rows={6} maxLength={5000} />
      </Field>

      <button className="btn btn--primary" type="submit" aria-disabled={sending}>
        {sending ? "Sending…" : "Send enquiry"} <Arrow />
      </button>

      <div role="status">
        {status.message && (
          <p className={`form__status form__status--${status.state}`}>
            {status.message}
            {status.state === "error" && (
              <>
                {" "}
                You can also email <a href={`mailto:${company.email}`}>{company.email}</a>.
              </>
            )}
          </p>
        )}
      </div>
    </form>
  );
}
