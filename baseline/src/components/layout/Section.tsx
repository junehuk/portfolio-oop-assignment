type SectionProps = {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
};

export function Section({ id, title, description, children }: SectionProps) {
  return (
    <section
      id={id}
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:py-20"
    >
      <div className="mb-9 max-w-3xl sm:mb-14">
        <h2 className="text-3xl font-bold tracking-normal text-slate-950 sm:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-5 text-lg leading-8 text-slate-500">
            {description}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
