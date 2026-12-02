export function ProductRow({
  name,
  description,
}: {
  name: string;
  description?: string;
}) {
  const showDescription =
    Boolean(description) && !description?.startsWith("[confirm]");

  return (
    <li className="group border-b border-berry/14 py-5 first:border-t">
      <div className="grid gap-2 md:grid-cols-[40%_1fr] md:items-start md:gap-6">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-[0.46em] h-1.5 w-1.5 shrink-0 rounded-full bg-cherry"
          />
          <h3 className="font-serif text-[26px] font-medium leading-[1.3] text-berry transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
            {name}
          </h3>
        </div>

        {showDescription && (
          <p className="max-w-[44ch] pl-[18px] text-[15px] leading-[1.6] text-ink/75 [text-wrap:pretty] md:pl-0">
            {description}
          </p>
        )}
      </div>
    </li>
  );
}
