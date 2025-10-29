
export function Status() {
  const statusData = [
    { label: "Unresolved", value: "60" },
    { label: "Overdue", value: "16", tone: "highlight" },
    { label: "Open", value: "43" },
    { label: "On hold", value: "64" },
  ];

  function StatusCard({ label, value, tone = "default" }) {
    const baseClasses =
      "flex flex-col items-center justify-center rounded-xl border bg-white px-6 py-5 text-center shadow-sm transition hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400";
    const highlightClasses =
      tone === "highlight"
        ? "border-indigo-300 ring-1 ring-indigo-200"
        : "border-transparent";

    return (
      <article className={`${baseClasses} ${highlightClasses}`}>
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
      </article>
    );
  }

  return (
    <section
      aria-labelledby="ticket-status-heading"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      <h2 id="ticket-status-heading" className="sr-only">
        Ticket status summary
      </h2>
      {statusData.map((card) => (
        <StatusCard key={card.label} {...card} />
      ))}
    </section>
  );
}