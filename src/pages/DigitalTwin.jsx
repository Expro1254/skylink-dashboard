import {
  Activity,
  AlertTriangle,
  Gauge,
  ShieldCheck,
  TrendingDown,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import ChartCard from "../components/ChartCard";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";

function getTwinState(health) {
  if (health >= 85) return "Healthy";
  if (health >= 65) return "Degrading";
  return "Critical";
}

function getStatusColor(status) {
  if (status === "Critical") return "text-red-300";
  if (status === "Warning") return "text-amber-300";
  return "text-emerald-300";
}

export default function DigitalTwin({ dashboardData }) {
  const { telemetryData, summary, datasetName } = dashboardData;

  const latest = telemetryData[telemetryData.length - 1] || {};
  const twinHealth = summary.twinHealth;
  const twinState = getTwinState(twinHealth);

  const timelineRows = telemetryData.map((row, index) => {
    const previousHealth = index === 0 ? 100 : telemetryData[index - 1].health;
    const loss = Math.max(0, previousHealth - row.health);

    return {
      ...row,
      loss,
    };
  });

  const riskFactors = [
    {
      factor: "Vibration",
      value: Number(latest.vibration || 0),
      riskScore: Math.min(100, Number(latest.vibration || 0) * 18),
    },
    {
      factor: "Oil Pressure",
      value: Number(latest.oil || 0),
      riskScore: Math.max(0, 100 - Number(latest.oil || 0) * 2),
    },
    {
      factor: "Engine Temp",
      value: Number(latest.temp || 0),
      riskScore: Math.min(100, Number(latest.temp || 0)),
    },
    {
      factor: "Fuel Flow",
      value: Number(latest.fuelFlow || 0),
      riskScore: Math.min(100, Number(latest.fuelFlow || 0) * 3),
    },
  ];

  const radialData = [
    {
      name: "Health",
      value: twinHealth,
    },
  ];

  return (
    <main className="min-h-screen flex-1 bg-[#0B0F19] px-7 py-6 text-white">
      <header className="mb-7 flex items-center justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-cyan-300">
            Digital Twin Evolution
          </p>
          <h1 className="mt-2 text-3xl font-black">
            Aircraft Virtual Health Model
          </h1>
          <p className="mt-2 text-slate-400">
            Dataset: <span className="text-cyan-300">{datasetName}</span>
          </p>
        </div>

        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-5 py-3">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-cyan-300">
            Current State
          </p>
          <p className="mt-1 text-lg font-black">{twinState}</p>
        </div>
      </header>

      <section className="mb-5 grid grid-cols-4 gap-5">
        <StatCard
          title="Twin Health"
          value={`${twinHealth}%`}
          subtitle="Current virtual aircraft health"
          icon={Gauge}
        />
        <StatCard
          title="Twin State"
          value={twinState}
          subtitle="Derived from health score"
          icon={ShieldCheck}
        />
        <StatCard
          title="Warning Events"
          value={summary.warningEvents}
          subtitle="Each warning reduces 5 points"
          icon={Activity}
        />
        <StatCard
          title="Critical Events"
          value={summary.criticalEvents}
          subtitle="Each critical reduces 10 points"
          icon={AlertTriangle}
          danger
        />
      </section>

      <section className="grid grid-cols-12 gap-5">
        <div className="col-span-4 rounded-[28px] border border-white/10 bg-[#111827] p-5">
          <h2 className="text-xl font-black">Current Twin Health</h2>
          <p className="mt-1 text-sm text-slate-400">
            Virtual aircraft health score
          </p>

          <div className="relative mt-6 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                innerRadius="72%"
                outerRadius="100%"
                data={radialData}
                startAngle={90}
                endAngle={-270}
              >
                <PolarAngleAxis
                  type="number"
                  domain={[0, 100]}
                  angleAxisId={0}
                  tick={false}
                />
                <RadialBar
                  background
                  dataKey="value"
                  cornerRadius={18}
                  fill="#38BDF8"
                />
              </RadialBarChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-5xl font-black">{twinHealth}%</p>
              <p className="mt-2 text-sm font-bold text-slate-400">
                {twinState}
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
            <p className="text-sm leading-6 text-slate-300">
              Digital Twin starts at <b className="text-white">100%</b>.
              Warning reduces <b className="text-amber-300">5</b> points.
              Critical reduces <b className="text-red-300">10</b> points.
            </p>
          </div>
        </div>

        <div className="col-span-8">
          <ChartCard
            title="Digital Twin Health Timeline"
            subtitle="Health score decreases when warning or critical events occur"
            badge="Dataset Driven"
          >
            <div className="h-[380px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={telemetryData}>
                  <defs>
                    <linearGradient id="twinHealth" x1="0" y1="0" x2="0" y2="1">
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
                    fill="url(#twinHealth)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>
      </section>

      <section className="mt-5 grid grid-cols-12 gap-5">
        <div className="col-span-7 rounded-[28px] border border-white/10 bg-[#111827] p-5">
          <div className="mb-5 flex items-center gap-3">
            <TrendingDown className="text-cyan-300" size={22} />
            <div>
              <h2 className="text-xl font-black">Degradation Timeline</h2>
              <p className="text-sm text-slate-400">
                Event-by-event Digital Twin health update
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {timelineRows.map((row, index) => (
              <div
                key={`${row.time}-${index}`}
                className="grid grid-cols-[90px_1fr_90px] items-center gap-4 rounded-2xl border border-white/10 bg-[#0B1220] px-4 py-3"
              >
                <div>
                  <p className="text-sm font-black">{row.time}</p>
                  <p className="text-xs text-slate-500">Time</p>
                </div>

                <div>
                  <StatusBadge status={row.status} />
                  <p className="mt-2 text-sm text-slate-400">
                    {row.status === "Critical"
                      ? "Critical telemetry caused major health degradation."
                      : row.status === "Warning"
                      ? "Warning telemetry caused minor health degradation."
                      : "Telemetry values remained stable."}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-lg font-black">{row.health}%</p>
                  <p className={`text-xs font-bold ${getStatusColor(row.status)}`}>
                    {row.loss > 0 ? `-${row.loss} pts` : "No loss"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5">
          <ChartCard
            title="Component Risk Factors"
            subtitle="Latest telemetry contribution to Digital Twin risk"
          >
            <div className="h-[360px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={riskFactors} layout="vertical">
                  <CartesianGrid stroke="#1F2937" horizontal={false} />
                  <XAxis type="number" stroke="#64748B" domain={[0, 100]} />
                  <YAxis
                    type="category"
                    dataKey="factor"
                    stroke="#94A3B8"
                    width={100}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#111827",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "16px",
                      color: "#fff",
                    }}
                  />
                  <Bar
                    dataKey="riskScore"
                    fill="#38BDF8"
                    radius={[0, 12, 12, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>
      </section>
    </main>
  );
}