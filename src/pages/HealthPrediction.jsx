import {
  Activity,
  AlertTriangle,
  BrainCircuit,
  Gauge,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import ChartCard from "../components/ChartCard";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";

function getMaintenanceAction(status, latest) {
  if (status === "Critical") {
    return {
      title: "Immediate inspection required",
      message:
        "Critical telemetry detected. Check vibration, oil pressure system, and engine temperature before next operation.",
      style: "border-red-400/20 bg-red-400/10 text-red-300",
    };
  }

  if (status === "Warning") {
    return {
      title: "Schedule maintenance inspection",
      message:
        "Warning condition detected. Monitor vibration, oil pressure and engine temperature closely.",
      style: "border-amber-400/20 bg-amber-400/10 text-amber-300",
    };
  }

  return {
    title: "No urgent maintenance required",
    message:
      "Aircraft telemetry is within normal range. Continue routine monitoring.",
    style: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
  };
}

function getRiskLevel(status) {
  if (status === "Critical") return "High";
  if (status === "Warning") return "Medium";
  return "Low";
}

export default function HealthPrediction({ dashboardData }) {
  const { telemetryData, predictionRows, summary, datasetName } = dashboardData;

  const latest = telemetryData[telemetryData.length - 1] || {};
  const latestStatus = summary.aircraftHealth;
  const riskLevel = getRiskLevel(latestStatus);
  const maintenance = getMaintenanceAction(latestStatus, latest);

  const normalCount = predictionRows.filter((row) => row.status === "Normal").length;
  const warningCount = predictionRows.filter((row) => row.status === "Warning").length;
  const criticalCount = predictionRows.filter((row) => row.status === "Critical").length;

  const distributionData = [
    { name: "Normal", value: normalCount },
    { name: "Warning", value: warningCount },
    { name: "Critical", value: criticalCount },
  ];

  const pieColors = ["#34D399", "#FBBF24", "#F87171"];

  const riskFactors = [
    {
      factor: "Engine Temp",
      value: Number(latest.temp || 0),
      score: Math.min(100, Number(latest.temp || 0)),
    },
    {
      factor: "Vibration",
      value: Number(latest.vibration || 0),
      score: Math.min(100, Number(latest.vibration || 0) * 18),
    },
    {
      factor: "Oil Pressure",
      value: Number(latest.oil || 0),
      score: Math.max(0, 100 - Number(latest.oil || 0) * 2),
    },
    {
      factor: "Throttle",
      value: Number(latest.throttle || 0),
      score: Math.min(100, Number(latest.throttle || 0)),
    },
    {
      factor: "Fuel Flow",
      value: Number(latest.fuelFlow || 0),
      score: Math.min(100, Number(latest.fuelFlow || 0) * 3),
    },
  ];

  return (
    <main className="min-h-screen flex-1 bg-[#0B0F19] px-7 py-6 text-white">
      <header className="mb-7 flex items-center justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-cyan-300">
            ML Health Prediction
          </p>

          <h1 className="mt-2 text-3xl font-black">
            Aircraft Health Prediction
          </h1>

          <p className="mt-2 text-slate-400">
            Dataset: <span className="text-cyan-300">{datasetName}</span>
          </p>
        </div>

        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-5 py-3">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-cyan-300">
            Latest Prediction
          </p>
          <p className="mt-1 text-lg font-black">{latestStatus}</p>
        </div>
      </header>

      <section className="mb-5 grid grid-cols-4 gap-5">
        <StatCard
          title="Predicted Health"
          value={latestStatus}
          subtitle="Latest aircraft state"
          icon={Activity}
          danger={latestStatus === "Critical"}
        />

        <StatCard
          title="Risk Level"
          value={riskLevel}
          subtitle="Derived from telemetry"
          icon={AlertTriangle}
          danger={riskLevel === "High"}
        />

        <StatCard
          title="Prediction Model"
          value="Rules"
          subtitle="Random Forest later via backend"
          icon={BrainCircuit}
        />

        <StatCard
          title="Records Scanned"
          value={summary.telemetryRecords}
          subtitle="Telemetry rows processed"
          icon={Gauge}
        />
      </section>

      <section className="grid grid-cols-12 gap-5">
        <div className="col-span-4 rounded-[28px] border border-white/10 bg-[#111827] p-5">
          <h2 className="text-xl font-black">Current Health Status</h2>
          <p className="mt-1 text-sm text-slate-400">
            Latest predicted aircraft condition
          </p>

          <div className="mt-8 flex flex-col items-center justify-center">
            <div className="flex h-44 w-44 items-center justify-center rounded-full border-[16px] border-cyan-400/20 bg-[#0B1220]">
              <div className="text-center">
                <p className="text-3xl font-black">{latestStatus}</p>
                <p className="mt-2 text-sm font-bold text-slate-400">
                  {riskLevel} Risk
                </p>
              </div>
            </div>

            <div className="mt-6">
              <StatusBadge status={latestStatus} />
            </div>
          </div>
        </div>

        <div className="col-span-4">
          <ChartCard
            title="Prediction Distribution"
            subtitle="Normal, Warning and Critical events"
          >
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distributionData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={4}
                  >
                    {distributionData.map((entry, index) => (
                      <Cell key={entry.name} fill={pieColors[index]} />
                    ))}
                  </Pie>

                  <Tooltip
                    contentStyle={{
                      background: "#111827",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "16px",
                      color: "#fff",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <MiniCount label="Normal" value={normalCount} color="text-emerald-300" />
              <MiniCount label="Warning" value={warningCount} color="text-amber-300" />
              <MiniCount label="Critical" value={criticalCount} color="text-red-300" />
            </div>
          </ChartCard>
        </div>

        <div className="col-span-4 rounded-[28px] border border-white/10 bg-[#111827] p-5">
          <div className="mb-4 flex items-center gap-3">
            <Wrench size={22} className="text-cyan-300" />
            <h2 className="text-xl font-black">Maintenance Action</h2>
          </div>

          <div className={`rounded-2xl border p-4 ${maintenance.style}`}>
            <p className="font-black">{maintenance.title}</p>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {maintenance.message}
            </p>
          </div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-[#0B1220] p-4">
            <p className="text-sm font-black text-white">Prediction Rules</p>

            <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-400">
              <li>Critical: vibration ≥ 5.0g or oil pressure &lt; 35 PSI</li>
              <li>Warning: vibration ≥ 3.3g or oil pressure ≤ 39 PSI</li>
              <li>Normal: telemetry values remain stable</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-5 grid grid-cols-12 gap-5">
        <div className="col-span-5">
          <ChartCard
            title="Telemetry Risk Factors"
            subtitle="Latest telemetry contribution to prediction"
          >
            <div className="h-[360px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={riskFactors} layout="vertical">
                  <CartesianGrid stroke="#1F2937" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} stroke="#64748B" />
                  <YAxis
                    type="category"
                    dataKey="factor"
                    stroke="#94A3B8"
                    width={105}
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
                    dataKey="score"
                    fill="#38BDF8"
                    radius={[0, 12, 12, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

        <div className="col-span-7 rounded-[28px] border border-white/10 bg-[#111827] p-5">
          <div className="mb-4 flex items-center gap-3">
            <ShieldCheck size={22} className="text-cyan-300" />
            <h2 className="text-xl font-black">Prediction Results Table</h2>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-[0.14em] text-slate-500">
                <th className="pb-3">Time</th>
                <th className="pb-3">Engine Temp</th>
                <th className="pb-3">Vibration</th>
                <th className="pb-3">Oil Pressure</th>
                <th className="pb-3">Prediction</th>
              </tr>
            </thead>

            <tbody>
              {predictionRows.map((row, index) => (
                <tr key={`${row.time}-${index}`} className="border-b border-white/5">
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
      </section>
    </main>
  );
}

function MiniCount({ label, value, color }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0B1220] p-3 text-center">
      <p className={`text-2xl font-black ${color}`}>{value}</p>
      <p className="mt-1 text-xs font-bold text-slate-500">{label}</p>
    </div>
  );
}