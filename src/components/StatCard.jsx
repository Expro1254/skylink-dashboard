export default function StatCard({ title, value, subtitle, icon: Icon, danger }) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-[#111827] p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-400">{title}</p>
          <h2 className="mt-3 text-3xl font-black text-white">{value}</h2>
          <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
            danger
              ? "bg-red-400/10 text-red-300"
              : "bg-cyan-400/10 text-cyan-300"
          }`}
        >
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}