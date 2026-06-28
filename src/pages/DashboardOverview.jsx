import {
  Activity,
  AlertTriangle,
  Database,
  Gauge,
  Upload,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import ChartCard from "../components/ChartCard";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";

export default function DashboardOverview({ dashboardData, setActivePage }) {
  const metadata = dashboardData.metadata || {};
  const { telemetryData, predictionRows, summary, datasetName } = dashboardData;

  return (
    <main className="min-h-screen flex-1 bg-[#0B0F19] px-7 py-6">
      <header className="mb-7 flex items-center justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-cyan-300">
            Aircraft Health Monitoring
          </p>
          <h1 className="mt-2 text-3xl font-black text-white">
            SkyLink Integrated Dashboard
          </h1>
          <p className="mt-2 text-slate-400">
            Active dataset: <span className="text-cyan-300">{datasetName}</span>
          </p>
        </div>

        <button  onClick={() => setActivePage("upload")}  className="flex items-center gap-2 rounded-2xl bg-cyan-400 px-5 py-3 font-black text-slate-950">
          <Upload size={18} />
          CSV Active
        </button>
      </header>

      <section className="mb-5 grid grid-cols-12 gap-5">
        <DashboardMetadataCard
          label="Aircraft Model"
          value={metadata.aircraftModel || "Cessna 172 Skyhawk - Simulated"}
          description="Display only. Aircraft selection happens inside Microsoft Flight Simulator."
        />
        <DashboardMetadataCard
          label="Frequency Range"
          value={metadata.frequencyRange || "10 Hz telemetry sampling"}
          description="Telemetry sampling frequency used during simulation."
        />
        <DashboardMetadataCard
          label="Telemetry Source"
          value={
            dashboardData.datasetName === "Built-in Demo Dataset"
              ? "Built-in Demo Dataset"
              : "Uploaded CSV Dataset"
          }
          description="Current source of aircraft telemetry data."
        />
        <DashboardMetadataCard
          label="Mission Mode"
          value={metadata.missionControlMode || "Dataset Replay Mode"}
          description="Simulation metadata used for dashboard monitoring."
        />
      </section>

      <section className="mb-5 grid grid-cols-4 gap-5">
        <StatCard
          title="Aircraft Health"
          value={summary.aircraftHealth}
          subtitle="Latest prediction state"
          icon={Activity}
        />
        <StatCard
          title="Digital Twin"
          value={`${summary.twinHealth}%`}
          subtitle="Current virtual health"
          icon={Gauge}
        />
        <StatCard
          title="Telemetry Records"
          value={summary.telemetryRecords}
          subtitle="CSV rows processed"
          icon={Database}
        />
        <StatCard
          title="Critical Events"
          value={summary.criticalEvents}
          subtitle="High-risk condition"
          icon={AlertTriangle}
          danger
        />
      </section>

      <section className="grid grid-cols-12 gap-5">
        <div className="col-span-8">
          <ChartCard
            title="Telemetry Trend"
            subtitle="Engine temperature, vibration and oil pressure"
            badge="Dataset Driven"
          >
            <div className="h-[330px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={telemetryData}>
                  <CartesianGrid stroke="#1F2937" vertical={false} />
                  <XAxis dataKey="time" stroke="#64748B" />
                  <YAxis stroke="#64748B" />
                  <Tooltip
                    contentStyle={{
                      background: "#111827",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "16px",
                      color: "#fff",
                    }}
                  />
                  <Line type="monotone" dataKey="temp" stroke="#38BDF8" strokeWidth={3} dot={false} />
                  <Line type="monotone" dataKey="vibration" stroke="#FBBF24" strokeWidth={3} dot={false} />
                  <Line type="monotone" dataKey="oil" stroke="#94A3B8" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

        <div className="col-span-4">
          <ChartCard title="Digital Twin Health" subtitle="Health score degradation timeline">
            <div className="mt-5 h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={telemetryData}>
                  <defs>
                    <linearGradient id="health" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#38BDF8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#1F2937" vertical={false} />
                  <XAxis dataKey="time" stroke="#64748B" />
                  <YAxis stroke="#64748B" domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      background: "#111827",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "16px",
                      color: "#fff",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="health"
                    stroke="#38BDF8"
                    strokeWidth={3}
                    fill="url(#health)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>
      </section>

      <section className="mt-5 grid grid-cols-12 gap-5">
        <div className="col-span-8 rounded-[28px] border border-white/10 bg-[#111827] p-5">
          <h2 className="mb-4 text-xl font-black text-white">Prediction Results</h2>

          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-[0.14em] text-slate-500">
                <th className="pb-3">Time</th>
                <th className="pb-3">Engine Temp</th>
                <th className="pb-3">Vibration</th>
                <th className="pb-3">Oil Pressure</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {predictionRows.map((row) => (
                <tr key={`${row.time}-${row.status}`} className="border-b border-white/5">
                  <td className="py-4 font-bold text-white">{row.time}</td>
                  <td className="py-4 text-slate-300">{row.temp}°C</td>
                  <td className="py-4 text-slate-300">{row.vibration}g</td>
                  <td className="py-4 text-slate-300">{row.oil} PSI</td>
                  <td className="py-4">
                    <StatusBadge status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="col-span-4 rounded-[28px] border border-white/10 bg-[#111827] p-5">
          <h2 className="text-xl font-black text-white">Digital Twin Insight</h2>

          <p className="mt-3 text-sm leading-6 text-slate-400">
            Digital Twin health starts at <b className="text-white">100%</b>.
            Warning events reduce health by <b className="text-amber-300">5</b>,
            and Critical events reduce health by <b className="text-red-300">10</b>.
          </p>

          <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
            <p className="text-sm font-black text-cyan-300">Current Twin Health</p>
            <p className="mt-2 text-3xl font-black text-white">{summary.twinHealth}%</p>
          </div>
        </div>
      </section>
    </main>
  );
}

function DashboardMetadataCard({ label, value, description }) {
  return (
    <div className="col-span-3 rounded-[26px] border border-white/10 bg-[#111827] p-5">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-cyan-300">
        {label}
      </p>
      <h3 className="mt-3 text-lg font-black text-white">
        {value}
      </h3>
      <p className="mt-2 text-xs leading-5 text-slate-400">
        {description}
      </p>
    </div>
  );
}