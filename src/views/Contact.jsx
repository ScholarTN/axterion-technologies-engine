import ContactForm from "../components/ContactForm.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { company, socials, whatsappUrl } from "../data/site.js";

export default function Contact({ serviceId }) {
  return (
    <>
      <PageHeader
        title="Start a project"
        lead="Tell us about the business problem. We will come back to you with a clear, honest view of how technology can help."
      />
      <section className="section" aria-label="Contact details and enquiry form">
        <div className="container contact">
          <dl className="contact__details">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  {company.whatsapp.label}
                </a>
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{company.location}</dd>
            </div>
            <div>
              <dt>Follow</dt>
              <dd>
                {socials.map((social) => (
                  <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                    {social.label}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
          <ContactForm serviceId={serviceId} />
        </div>
      </section>
    </>
  );
}
