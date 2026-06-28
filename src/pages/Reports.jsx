import {
  ClipboardList,
  Database,
  Download,
  FileDown,
  FileText,
  Gauge,
} from "lucide-react";

import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";

function downloadTextFile(filename, content, type = "text/plain") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

function convertToCsv(rows) {
  if (!rows || rows.length === 0) return "";

  const headers = Object.keys(rows[0]);
  const csvRows = rows.map((row) =>
    headers.map((header) => row[header]).join(",")
  );

  return [headers.join(","), ...csvRows].join("\n");
}

export default function Reports({ dashboardData }) {
  const { telemetryData, predictionRows, summary, datasetName } = dashboardData;

  const latestPrediction = summary.aircraftHealth;
  const twinHealth = summary.twinHealth;

  const fullReport = `
SkyLink Integrated Aircraft Health & Digital Twin Dashboard
==========================================================

Dataset Name:
${datasetName}

Telemetry Records:
${summary.telemetryRecords}

Latest Aircraft Health Prediction:
${latestPrediction}

Digital Twin Health Score:
${twinHealth}%

Warning Events:
${summary.warningEvents}

Critical Events:
${summary.criticalEvents}

System Flow:
CSV Telemetry Upload -> Dataset Processing -> Health Prediction -> Digital Twin Update -> Report Export

Prediction Rules:
Critical:
- Vibration >= 5.0g
- Oil Pressure < 35 PSI
- Engine Temperature >= 90°C

Warning:
- Vibration >= 3.3g
- Oil Pressure <= 39 PSI
- Engine Temperature >= 84°C

Digital Twin Rules:
- Digital Twin starts at 100%
- Normal event: no health loss
- Warning event: -5 health points
- Critical event: -10 health points

Key Project Insight:
The uploaded telemetry dataset is processed to detect aircraft health condition.
Warning and Critical events reduce the Digital Twin health score and create a
virtual degradation timeline for aircraft monitoring.

Latest Status:
Aircraft Health: ${latestPrediction}
Digital Twin Health: ${twinHealth}%
`;

  const predictionCsv = convertToCsv(predictionRows);
  const telemetryCsv = convertToCsv(telemetryData);

  const twinHistoryCsv = convertToCsv(
    telemetryData.map((row) => ({
      time: row.time,
      health_score: row.health,
      prediction: row.status,
      engine_temp: row.temp,
      vibration: row.vibration,
      oil_pressure: row.oil,
    }))
  );

  const jsonReport = JSON.stringify(dashboardData, null, 2);

  return (
    <main className="min-h-screen flex-1 bg-[#0B0F19] px-7 py-6 text-white">
      <header className="mb-7 flex items-center justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-cyan-300">
            Export Center
          </p>

          <h1 className="mt-2 text-3xl font-black">Export Reports</h1>

          <p className="mt-2 text-slate-400">
            Dataset: <span className="text-cyan-300">{datasetName}</span>
          </p>
        </div>

        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-5 py-3">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-cyan-300">
            Report Status
          </p>
          <p className="mt-1 text-lg font-black">Ready</p>
        </div>
      </header>

      <section className="mb-5 grid grid-cols-4 gap-5">
        <StatCard
          title="Records"
          value={summary.telemetryRecords}
          subtitle="Telemetry rows"
          icon={Database}
        />

        <StatCard
          title="Prediction"
          value={latestPrediction}
          subtitle="Latest aircraft status"
          icon={ClipboardList}
          danger={latestPrediction === "Critical"}
        />

        <StatCard
          title="Twin Health"
          value={`${twinHealth}%`}
          subtitle="Virtual health score"
          icon={Gauge}
        />

        <StatCard
          title="Reports"
          value="5"
          subtitle="Available downloads"
          icon={FileDown}
        />
      </section>

      <section className="grid grid-cols-12 gap-5">
        <div className="col-span-7 rounded-[28px] border border-white/10 bg-[#111827] p-5">
          <div className="mb-5 flex items-center gap-3">
            <FileText size={22} className="text-cyan-300" />
            <div>
              <h2 className="text-xl font-black">Download Reports</h2>
              <p className="text-sm text-slate-400">
                Export processed telemetry, predictions, Digital Twin history and
                final summary.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <ReportButton
              title="Full Summary Report"
              subtitle="Complete text report"
              onClick={() =>
                downloadTextFile(
                  "skylink_full_report.txt",
                  fullReport,
                  "text/plain"
                )
              }
            />

            <ReportButton
              title="Prediction Results"
              subtitle="CSV prediction output"
              onClick={() =>
                downloadTextFile(
                  "skylink_prediction_results.csv",
                  predictionCsv,
                  "text/csv"
                )
              }
            />

            <ReportButton
              title="Telemetry Dataset"
              subtitle="Processed telemetry CSV"
              onClick={() =>
                downloadTextFile(
                  "skylink_processed_telemetry.csv",
                  telemetryCsv,
                  "text/csv"
                )
              }
            />

            <ReportButton
              title="Digital Twin History"
              subtitle="Health score timeline CSV"
              onClick={() =>
                downloadTextFile(
                  "skylink_digital_twin_history.csv",
                  twinHistoryCsv,
                  "text/csv"
                )
              }
            />

            <ReportButton
              title="JSON Project Data"
              subtitle="Complete dashboard data"
              onClick={() =>
                downloadTextFile(
                  "skylink_dashboard_data.json",
                  jsonReport,
                  "application/json"
                )
              }
            />
          </div>
        </div>

        <div className="col-span-5 rounded-[28px] border border-white/10 bg-[#111827] p-5">
          <h2 className="text-xl font-black">Report Summary</h2>

          <div className="mt-5 space-y-4">
            <SummaryRow label="Dataset" value={datasetName} />
            <SummaryRow label="Telemetry records" value={summary.telemetryRecords} />
            <SummaryRow label="Warning events" value={summary.warningEvents} />
            <SummaryRow label="Critical events" value={summary.criticalEvents} />
            <SummaryRow label="Digital Twin health" value={`${summary.twinHealth}%`} />
          </div>

          <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
            <p className="text-sm font-black text-cyan-300">
              Current Aircraft Health
            </p>

            <div className="mt-3">
              <StatusBadge status={latestPrediction} />
            </div>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              This report is generated from the currently active dataset.
              When a new CSV is uploaded, all reports update automatically.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-5 rounded-[28px] border border-white/10 bg-[#111827] p-5">
        <h2 className="text-xl font-black">Report Preview</h2>

        <pre className="mt-5 max-h-[420px] overflow-auto rounded-2xl border border-white/10 bg-[#0B1220] p-5 text-sm leading-6 text-slate-300">
          {fullReport}
        </pre>
      </section>
    </main>
  );
}

function ReportButton({ title, subtitle, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0B1220] p-4 text-left transition hover:border-cyan-400/30 hover:bg-cyan-400/5"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
        <Download size={20} />
      </div>

      <div>
        <p className="font-black text-white">{title}</p>
        <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
      </div>
    </button>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0B1220] px-4 py-3">
      <span className="text-sm text-slate-400">{label}</span>
      <span className="max-w-[220px] truncate text-right font-black text-white">
        {value}
      </span>
    </div>
  );
}