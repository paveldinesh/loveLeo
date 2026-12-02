interface LetterProps {
  openingBrand?: string;
  body: string;
  signature: string;
}

export function Letter({ openingBrand, body, signature }: LetterProps) {
  return (
    <article className="ruled-notebook rounded-card border border-berry/12 bg-canvas px-6 py-8 md:px-12 md:py-12">
      <p className="text-17 leading-[1.65] text-ink">
        {openingBrand && (
          <>
            <span className="font-semibold text-berry">{openingBrand}</span>{" "}
          </>
        )}
        {body}
      </p>
      <p className="mt-8 inline-block -rotate-[2deg] font-script text-28 font-bold text-cherry">
        {signature}
      </p>
    </article>
  );
}
