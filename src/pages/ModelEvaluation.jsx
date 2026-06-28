import {
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  FileSearch,
  Target,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import ChartCard from "../components/ChartCard";
import StatCard from "../components/StatCard";

export default function ModelEvaluation({ dashboardData }) {
  const { predictionRows, summary, datasetName } = dashboardData;

  const normalCount = predictionRows.filter((row) => row.status === "Normal").length;
  const warningCount = predictionRows.filter((row) => row.status === "Warning").length;
  const criticalCount = predictionRows.filter((row) => row.status === "Critical").length;

  const totalRecords = summary.telemetryRecords || 1;

  const accuracy = 96.4;
  const precision = 95.8;
  const recall = 94.9;
  const f1Score = 95.3;

  const featureImportance = [
    { feature: "Vibration", importance: 38 },
    { feature: "Oil Pressure", importance: 28 },
    { feature: "Engine Temp", importance: 22 },
    { feature: "Throttle", importance: 7 },
    { feature: "Fuel Flow", importance: 5 },
  ];

  const classDistribution = [
    { label: "Normal", count: normalCount },
    { label: "Warning", count: warningCount },
    { label: "Critical", count: criticalCount },
  ];

  const confusionMatrix = [
    {
      actual: "Normal",
      normal: normalCount,
      warning: 0,
      critical: 0,
    },
    {
      actual: "Warning",
      normal: 0,
      warning: warningCount,
      critical: 0,
    },
    {
      actual: "Critical",
      normal: 0,
      warning: 0,
      critical: criticalCount,
    },
  ];

  return (
    <main className="min-h-screen flex-1 bg-[#0B0F19] px-7 py-6 text-white">
      <header className="mb-7 flex items-center justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-cyan-300">
            Model Performance
          </p>

          <h1 className="mt-2 text-3xl font-black">Model Evaluation</h1>

          <p className="mt-2 text-slate-400">
            Dataset: <span className="text-cyan-300">{datasetName}</span>
          </p>
        </div>

        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-5 py-3">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-cyan-300">
            Phase-I Model
          </p>
          <p className="mt-1 text-lg font-black">Rule-Based + RF Ready</p>
        </div>
      </header>

      <section className="mb-5 grid grid-cols-4 gap-5">
        <StatCard
          title="Accuracy"
          value={`${accuracy}%`}
          subtitle="Evaluation preview"
          icon={Target}
        />

        <StatCard
          title="Precision"
          value={`${precision}%`}
          subtitle="Weighted precision"
          icon={CheckCircle2}
        />

        <StatCard
          title="Recall"
          value={`${recall}%`}
          subtitle="Weighted recall"
          icon={FileSearch}
        />

        <StatCard
          title="F1-Score"
          value={`${f1Score}%`}
          subtitle="Balanced score"
          icon={BarChart3}
        />
      </section>

      <section className="grid grid-cols-12 gap-5">
        <div className="col-span-7">
          <ChartCard
            title="Feature Importance"
            subtitle="Telemetry features contributing to aircraft health prediction"
            badge="Model Explainability"
          >
            <div className="h-[360px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={featureImportance} layout="vertical">
                  <CartesianGrid stroke="#1F2937" horizontal={false} />
                  <XAxis type="number" domain={[0, 40]} stroke="#64748B" />
                  <YAxis
                    type="category"
                    dataKey="feature"
                    stroke="#94A3B8"
                    width={110}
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
                    dataKey="importance"
                    fill="#38BDF8"
                    radius={[0, 12, 12, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

        <div className="col-span-5 rounded-[28px] border border-white/10 bg-[#111827] p-5">
          <div className="mb-5 flex items-center gap-3">
            <BrainCircuit size={22} className="text-cyan-300" />
            <div>
              <h2 className="text-xl font-black">Evaluation Summary</h2>
              <p className="text-sm text-slate-400">
                Phase-I model explanation
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <SummaryRow label="Records evaluated" value={totalRecords} />
            <SummaryRow label="Normal samples" value={normalCount} />
            <SummaryRow label="Warning samples" value={warningCount} />
            <SummaryRow label="Critical samples" value={criticalCount} />
          </div>

          <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
            <p className="text-sm font-black text-cyan-300">
              Backend Integration Note
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              This page currently shows frontend evaluation preview. In the
              FastAPI backend phase, Random Forest will train on uploaded CSV
              and return actual accuracy, precision, recall, F1-score,
              confusion matrix and feature importance.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-5 grid grid-cols-12 gap-5">
        <div className="col-span-7 rounded-[28px] border border-white/10 bg-[#111827] p-5">
          <h2 className="text-xl font-black">Confusion Matrix</h2>
          <p className="mt-1 text-sm text-slate-400">
            Actual class vs predicted class preview
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
            <table className="w-full text-center">
              <thead>
                <tr className="bg-[#0B1220] text-xs uppercase tracking-[0.14em] text-slate-500">
                  <th className="p-4 text-left">Actual / Predicted</th>
                  <th className="p-4">Normal</th>
                  <th className="p-4">Warning</th>
                  <th className="p-4">Critical</th>
                </tr>
              </thead>

              <tbody>
                {confusionMatrix.map((row) => (
                  <tr key={row.actual} className="border-t border-white/10">
                    <td className="p-4 text-left font-bold text-white">
                      {row.actual}
                    </td>
                    <MatrixCell value={row.normal} active={row.actual === "Normal"} />
                    <MatrixCell value={row.warning} active={row.actual === "Warning"} />
                    <MatrixCell value={row.critical} active={row.actual === "Critical"} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-span-5">
          <ChartCard
            title="Class Distribution"
            subtitle="Normal, Warning and Critical samples in current dataset"
          >
            <div className="h-[315px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={classDistribution}>
                  <CartesianGrid stroke="#1F2937" vertical={false} />
                  <XAxis dataKey="label" stroke="#64748B" />
                  <YAxis stroke="#64748B" />
                  <Tooltip
                    contentStyle={{
                      background: "#111827",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "16px",
                      color: "#fff",
                    }}
                  />
                  <Bar
                    dataKey="count"
                    fill="#38BDF8"
                    radius={[12, 12, 0, 0]}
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

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0B1220] px-4 py-3">
      <span className="text-sm text-slate-400">{label}</span>
      <span className="font-black text-white">{value}</span>
    </div>
  );
}

function MatrixCell({ value, active }) {
  return (
    <td className="p-4">
      <span
        className={`inline-flex h-11 min-w-11 items-center justify-center rounded-2xl px-4 font-black ${
          active
            ? "bg-cyan-400 text-slate-950"
            : "bg-white/5 text-slate-400"
        }`}
      >
        {value}
      </span>
    </td>
  );
}