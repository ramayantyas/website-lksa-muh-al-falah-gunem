const tones = {
  white: "bg-white",
  mist: "bg-mist",
  dark: "bg-ink-800 text-white",
};

export default function Section({ id, tone = "white", className = "", children }) {
  return (
    <section
      id={id}
      className={`overflow-hidden scroll-mt-20 py-16 sm:py-20 lg:py-24 ${tones[tone] || tones.white} ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}
