import type { Metadata } from "next";

export const metadata: Metadata = { title: "Frequently asked questions" };

const questions = [
  {
    question: "Can I order a server today?",
    answer: "No. This project is pre-launch. The catalogue is published for planning and feedback only; there is no checkout and no production hosting service available yet."
  },
  {
    question: "Which games are planned for the first release?",
    answer: "The initial scope is deliberately limited to Counter-Strike 1.6 and Counter-Strike 2. Other games are outside the first release so the infrastructure can be tested and supported properly."
  },
  {
    question: "Where will the servers be located?",
    answer: "Frankfurt, Germany and Vienna, Austria are candidate locations in the planning notes. Neither should be treated as a live region. The first location will be selected after provider terms, network quality, latency and game-traffic DDoS protection are checked."
  },
  {
    question: "Will game-server DDoS protection be included?",
    answer: "The upstream provider and protection scope have not yet been selected. Game traffic is commonly UDP-based, so generic website protection or filtering inside the server is not enough to establish that a service is protected. The exact coverage and limitations will be documented before sales begin."
  },
  {
    question: "Which control panel will be used?",
    answer: "Pterodactyl Panel and Wings are the current candidates for game-server management. They have not yet been deployed or integrated with customer accounts, so the final configuration is still subject to testing."
  },
  {
    question: "Will customers receive dedicated CPU cores?",
    answer: "No dedicated-core claim is being made. Final plans will explain whether CPU is shared, what limits apply and how capacity is measured. Container CPU quotas are not the same as dedicated physical cores."
  },
  {
    question: "Will Linux VPS hosting be available?",
    answer: "General-purpose VPS hosting is a later expansion. It requires suitable bare-metal hardware, KVM virtualization, VM lifecycle automation, IP management, backups, console access and abuse controls. It is not part of the initial game-hosting release."
  },
  {
    question: "What are the refund and support policies?",
    answer: "Those policies have not been finalized because no paid service is available. They will be published before checkout is enabled, including support hours, cancellation terms and the procedure for reporting abuse or security issues."
  }
];

export default function FaqPage() {
  return (
    <section className="page container">
      <div className="page-intro">
        <span className="eyebrow">CLEAR ANSWERS</span>
        <h1>Frequently asked questions</h1>
        <p>These answers describe the current plan, not a live hosting service. We will update them as providers, infrastructure and operating policies are confirmed.</p>
      </div>
      <div className="faq-list">
        {questions.map((item, index) => (
          <article className="faq-item" key={item.question}>
            <span className="faq-number">0{index + 1}</span>
            <div><h2>{item.question}</h2><p>{item.answer}</p></div>
          </article>
        ))}
      </div>
      <div className="callout">There is not yet an official support channel. During pre-launch, project feedback can be submitted through GitHub Issues. Do not post passwords, API keys, private customer data or other sensitive information in a public issue.</div>
    </section>
  );
}