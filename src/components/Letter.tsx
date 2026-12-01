interface LetterProps {
  paragraphs: string[];
  signature: string;
}

export function Letter({ paragraphs, signature }: LetterProps) {
  return (
    <article className="ruled-notebook rounded-card border border-berry/12 bg-canvas px-6 py-8 md:px-12 md:py-12">
      <div className="space-y-8 text-16 md:text-17 leading-[32px] text-ink">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <p className="mt-8 font-script text-28 font-bold text-cherry">
        {signature}
      </p>
    </article>
  );
}
