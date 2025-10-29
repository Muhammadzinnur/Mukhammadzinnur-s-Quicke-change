// src/components/Tasks.jsx

const unresolvedTickets = [
  { title: "Waiting on Feature Request", value: "4238" },
  { title: "Awaiting Customer Response", value: "1005" },
  { title: "Awaiting Developer Fix", value: "914" },
  { title: "Pending", value: "281" },
];

const tasks = [
  { title: "Finish ticket update", status: "URGENT", tone: "urgent" },
  { title: "Create new ticket example", status: "NEW", tone: "new" },
  { title: "Update ticket report", status: "DEFAULT", tone: "default" },
];

// 🔹 Status badge (har bir task yonidagi belgi)
function StatusBadge({ tone, children }) {
  const colorMap = {
    urgent: "bg-orange-100 text-orange-600",
    new: "bg-emerald-100 text-emerald-600",
    default: "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${colorMap[tone]}`}
    >
      {children}
    </span>
  );
}

// 🔹 Asosiy komponent
export function Tasks() {
  return (
    <section className="grid gap-6 lg:grid-cols-2">
      {/* 🔸 Unresolved tickets panel */}
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Unresolved tickets
            </h2>
            <p className="text-sm text-slate-500">Group: Support</p>
          </div>
          <a
            href="#"
            className="text-sm font-medium text-indigo-500 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            View details
          </a>
        </div>

        <dl className="mt-6 space-y-5">
          {unresolvedTickets.map((ticket) => (
            <div
              key={ticket.title}
              className="flex items-center justify-between border-b border-slate-200 pb-4 last:border-0 last:pb-0"
            >
              <dt className="text-sm text-slate-600">{ticket.title}</dt>
              <dd className="text-base font-semibold text-slate-900">
                {ticket.value}
              </dd>
            </div>
          ))}
        </dl>
      </article>

      {/* 🔸 Tasks panel */}
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Tasks</h2>
          <a
            href="#"
            className="text-sm font-medium text-indigo-500 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            View all
          </a>
        </div>

        <p className="mt-2 text-sm text-slate-500">Create new task</p>

        <ul className="mt-6 space-y-4" role="list">
          {tasks.map((task) => (
            <li
              key={task.title}
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 hover:bg-slate-50 transition"
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="task-status"
                  className="h-4 w-4 accent-indigo-500"
                  aria-label={task.title}
                />
                <span className="text-sm font-medium text-slate-700">
                  {task.title}
                </span>
              </div>
              <StatusBadge tone={task.tone}>{task.status}</StatusBadge>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-indigo-500 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          + Add task
        </button>
      </article>
    </section>
  );
}
