export function DashboardCard({ title, value, detail, icon: Icon, chart, color = "blue" }) {
    const colors = {
    blue: {
        bg: "bg-blue-500/10",
        text: "text-blue-400"
    },
    green: {
        bg: "bg-green-500/10",
        text: "text-green-400"
    },
    yellow: {
        bg: "bg-yellow-500/10",
        text: "text-yellow-400"
    },
    purple: {
        bg: "bg-purple-500/10",
        text: "text-purple-400"
    }
}
    const theme = colors[color] || colors.blue;

  return (
    <article className="rounded-xl border border-slate-800/60 bg-[#07162b]/80 p-5 shadow-xl shadow-black/10 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <div className="flex gap-4">
          {Icon && (
            <div className={`flex size-12 items-center justify-center rounded-lg ${theme.bg}`}>
              <Icon className={`size-6 ${theme.text}`} />
            </div>
          )}

          <div>
            <p className="text-sm text-slate-300">{title}</p>
            <strong className="block mt-2 text-2xl">{value}</strong>
            <span className="block text-xs mt-2 text-slate-400">{detail}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
