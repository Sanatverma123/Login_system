export default function PageHeading({
  title,
  description,
  leading,
  actions,
  className = "",
}) {
  return (
    <header className={`mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center ${className}`}>
      <div className="flex min-w-0 items-center gap-3">
        {leading}
        <div className="min-w-0">
          <h1 className="text-xl font-extrabold tracking-tight text-[var(--app-heading)] sm:text-2xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-1 text-sm text-[var(--app-muted)]">{description}</p>
          ) : null}
        </div>
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  );
}
