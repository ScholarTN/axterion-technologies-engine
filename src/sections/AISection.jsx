import NetworkVisual from "../components/NetworkVisual.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

const capabilities = [
  { title: "AI Strategy & Advisory", text: "Where AI creates measurable value in your business." },
  { title: "Custom AI Agents & RAG", text: "Systems that reason over your own knowledge and data." },
  { title: "Workflow Automation", text: "Manual, repetitive work removed from your team's day." },
  { title: "Ongoing Optimization", text: "Continuous tuning as your data and needs evolve." },
];

export default function AISection() {
  return (
    <section className="section section--dark" id="ai">
      <div className="container split">
        <Reveal className="split__text reveal">
          <SectionTitle
            eyebrow="Artificial Intelligence"
            title="AI That Solves Real Problems."
            subtitle="Most businesses don't need more AI hype. They need a clear-eyed plan for where AI creates value — and a team that can build it properly."
          />
          <div className="ai-capabilities">
            {capabilities.map((capability) => (
              <div className="ai-capability" key={capability.title}>
                <strong>{capability.title}</strong>
                <span>{capability.text}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <NetworkVisual />
        </Reveal>
      </div>
    </section>
  );
}
