export function ProductRow({
  name,
  description,
}: {
  name: string;
  description: string;
}) {
  return (
    <div className="border-b border-berry/12 py-3 first:border-t">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex items-center gap-3 shrink-0">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-berry/12 bg-canvas text-berry"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path
                d="M6 6.5H14V14.5C14 15.6046 13.1046 16.5 12 16.5H8C6.89543 16.5 6 15.6046 6 14.5V6.5Z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M5.5 4.5H14.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <h3 className="font-serif text-17 font-medium text-berry md:text-20">
            {name}
          </h3>
        </div>
        <p className="pl-11 text-14 text-ink/85 sm:pl-0 sm:text-right">
          {description}
        </p>
      </div>
    </div>
  );
}
