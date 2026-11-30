const signals = [
  "CYBERSECURITY",
  "NETWORKING",
  "SOFTWARE",
  "LINUX LABS",
  "LOCAL AI",
  "BUILD · TEST · DOCUMENT",
];

export default function SignalTicker() {
  return (
    <section className="signal-strip" aria-label="Areas of focus">
      <p className="sr-only">{signals.join(" · ")}</p>
      <div className="signal-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="signal-group" key={copy}>
            {signals.map((signal) => (
              <span className="signal-item" key={signal}>
                <i />
                {signal}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
