export function StackedCards({ steps }: { steps: { n: string; title: string; body: string }[] }) {
  return (
    <ol className="relative">
      {steps.map((s, i) => (
        <li
          key={s.n}
          className="sticky mb-6 rounded-2xl border border-line bg-ink p-8 md:p-12"
          style={{ top: `${96 + i * 24}px` }}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <span className="display text-5xl text-accent md:text-7xl">{s.n}</span>
            <div className="md:w-1/2">
              <h3 className="display text-2xl">{s.title}</h3>
              <p className="mt-4 text-muted">{s.body}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
