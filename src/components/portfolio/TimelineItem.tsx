type TimelineItemProps = {
  title: string;
  description: string;
  period?: string;
};

export function TimelineItem({
  title,
  description,
  period,
}: TimelineItemProps) {
  return (
    <div className="border-l border-slate-200 pl-5">
      {period ? (
        <p className="text-sm font-medium text-slate-500">{period}</p>
      ) : null}
      <h3 className="mt-1 text-base font-bold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}
