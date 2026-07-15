import FadeIn from "@/components/ui/FadeIn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

/** Consistent section header: olive eyebrow, headline, optional lede. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <FadeIn className="mx-auto max-w-2xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-olive-500">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold leading-snug text-wood-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-wood-600 sm:text-lg">
          {description}
        </p>
      )}
    </FadeIn>
  );
}
