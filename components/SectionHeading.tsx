export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={`mx-auto max-w-2xl ${
        align === "center" ? "text-center" : "text-left mx-0"
      }`}
    >
      {eyebrow && <p className="chip chip-mint mb-4">{eyebrow}</p>}
      <h2 className="text-3xl font-semibold tracking-tight text-ink-0 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-ink-2">
          {description}
        </p>
      )}
    </div>
  );
}
