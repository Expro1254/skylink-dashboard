export default function ChartCard({ title, subtitle, badge, children }) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-[#111827] p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-white">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
        </div>

        {badge && (
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-black text-cyan-300">
            {badge}
          </span>
        )}
      </div>

      {children}
    </div>
  );
}