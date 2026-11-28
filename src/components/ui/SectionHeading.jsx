export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
}) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <div className={`mb-10 sm:mb-14 ${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow ? (
        <p
          className={`mb-3 text-xs font-semibold uppercase tracking-[0.18em] ${
            dark ? "text-brand-300" : "text-brand-600"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl ${
          dark ? "text-white" : "text-ink-800"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            dark ? "text-brand-100" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
