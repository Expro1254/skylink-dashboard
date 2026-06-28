import { useState } from "react";
import Papa from "papaparse";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileText,
  Plane,
  Radio,
  UploadCloud,
} from "lucide-react";

import {
  buildDashboardData,
  demoCsvText,
  requiredColumns,
  validateCsvHeaders,
} from "../data/mockTelemetry";

const frequencyOptions = ["1 Hz", "5 Hz", "10 Hz", "20 Hz", "50 Hz", "100 Hz", "Custom"];

export default function UploadDataset({
  dashboardData,
  setDashboardData,
  setActivePage,
}) {
  const [validationResult, setValidationResult] = useState(null);
  const [aircraftModel, setAircraftModel] = useState("");
  const [frequencyRange, setFrequencyRange] = useState("10 Hz");
  const [customFrequencyRange, setCustomFrequencyRange] = useState("");

  const selectedFrequencyRange =
    frequencyRange === "Custom" ? customFrequencyRange.trim() : frequencyRange;

  const handleCsvUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (frequencyRange === "Custom" && !customFrequencyRange.trim()) {
      alert("Please enter custom frequency range.");
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      worker: true,
      complete: (result) => {
        const rows = result.data;
        const headers = result.meta.fields || Object.keys(rows[0] || {});
        const validation = validateCsvHeaders(headers);

        setValidationResult(validation);

        if (!validation.isValid) {
          return;
        }

        const newData = buildDashboardData(rows, file.name, {
          aircraftModel,
          frequencyRange: selectedFrequencyRange,
          telemetrySource: "Uploaded CSV Dataset",
          missionControlMode: "Dataset Replay Mode",
        });

        setDashboardData(newData);

        alert("Dataset uploaded successfully.");
        setActivePage("dashboard");
      },
      error: () => {
        alert("Failed to read CSV file.");
      },
    });
  };

  const downloadDemoCsv = () => {
    const blob = new Blob([demoCsvText], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "skylink_demo_telemetry.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen flex-1 bg-[#0B0F19] px-7 py-6 text-white">
      <header className="mb-7">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-cyan-300">
          Telemetry Pipeline
        </p>
        <h1 className="mt-2 text-3xl font-black">Upload Dataset</h1>
        <p className="mt-2 text-slate-400">
          Upload simulated aircraft telemetry CSV and attach mission metadata.
        </p>
      </header>

      <section className="grid grid-cols-12 gap-5">
        <div className="col-span-8 space-y-5">
          <div className="rounded-[28px] border border-white/10 bg-[#111827] p-6">
            <div className="mb-5 flex items-center gap-3">
              <Plane className="text-cyan-300" size={24} />
              <div>
                <h2 className="text-xl font-black">Mission Metadata</h2>
                <p className="mt-1 text-sm text-slate-400">
                  Aircraft model is display-only. Aircraft selection happens inside Microsoft Flight Simulator.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-300">
                  Aircraft Model
                </span>

                <input
                  value={aircraftModel}
                  onChange={(event) => setAircraftModel(event.target.value)}
                  placeholder="Example: Cessna 172 Skyhawk"
                  className="w-full rounded-2xl border border-white/10 bg-[#0B1220] px-4 py-3 text-sm font-bold text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
                />

                <p className="mt-2 text-xs text-slate-500">
                  Leave empty if your CSV has aircraft_model column.
                </p>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-300">
                  Frequency Range
                </span>

                <select
                  value={frequencyRange}
                  onChange={(event) => setFrequencyRange(event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-[#0B1220] px-4 py-3 text-sm font-bold text-white outline-none focus:border-cyan-400"
                >
                  {frequencyOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs text-slate-500">
                  Used as telemetry sampling frequency during simulation.
                </p>
              </label>
            </div>

            {frequencyRange === "Custom" && (
              <label className="mt-5 block">
                <span className="mb-2 block text-sm font-bold text-slate-300">
                  Custom Frequency Range
                </span>

                <input
                  value={customFrequencyRange}
                  onChange={(event) =>
                    setCustomFrequencyRange(event.target.value)
                  }
                  placeholder="Example: 1 Hz - 10 Hz / 100 ms sampling"
                  className="w-full rounded-2xl border border-white/10 bg-[#0B1220] px-4 py-3 text-sm font-bold text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
                />
              </label>
            )}
          </div>

          <div className="rounded-[28px] border border-dashed border-cyan-400/30 bg-[#111827] p-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
              <UploadCloud size={34} />
            </div>

            <div className="mt-5 text-center">
              <h2 className="text-2xl font-black">Upload telemetry CSV</h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-400">
                Select a CSV file containing aircraft telemetry fields like
                engine temperature, vibration, oil pressure, fuel flow and
                health status.
              </p>
            </div>

            <div className="mt-8 flex justify-center">
              <label className="cursor-pointer rounded-2xl bg-cyan-400 px-6 py-3 font-black text-slate-950 transition hover:bg-cyan-300">
                Choose CSV File
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleCsvUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="mt-6 flex justify-center">
              <button
                onClick={downloadDemoCsv}
                className="flex items-center gap-2 rounded-2xl border border-white/10 px-5 py-3 text-sm font-bold text-slate-300 hover:bg-white/5"
              >
                <Download size={17} />
                Download Demo CSV
              </button>
            </div>
          </div>

          {validationResult && !validationResult.isValid && (
            <div className="rounded-[28px] border border-red-400/20 bg-red-400/10 p-5">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-1 text-red-300" size={22} />

                <div>
                  <h2 className="text-xl font-black text-red-300">
                    CSV validation failed
                  </h2>

                  <p className="mt-2 text-sm text-slate-300">
                    Missing required columns:
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {validationResult.missingColumns.map((column) => (
                      <span
                        key={column}
                        className="rounded-full border border-red-400/20 bg-red-400/10 px-3 py-1 text-xs font-black text-red-300"
                      >
                        {column}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {validationResult && validationResult.isValid && (
            <div className="rounded-[28px] border border-emerald-400/20 bg-emerald-400/10 p-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-emerald-300" size={22} />
                <p className="font-black text-emerald-300">
                  CSV validation successful. Dashboard updated.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="col-span-4 space-y-5">
          <div className="rounded-[28px] border border-white/10 bg-[#111827] p-5">
            <div className="mb-4 flex items-center gap-3">
              <FileText className="text-cyan-300" size={22} />
              <h2 className="text-xl font-black">Current Dataset</h2>
            </div>

            <p className="text-sm text-slate-400">Dataset name</p>
            <p className="mt-1 font-bold text-white">
              {dashboardData.datasetName}
            </p>

            <div className="mt-5 space-y-3">
              <WideInfoBox
                label="Aircraft Model"
                value={
                  dashboardData.metadata?.aircraftModel ||
                  "Cessna 172 Skyhawk - Simulated"
                }
              />

              <WideInfoBox
                label="Frequency Range"
                value={
                  dashboardData.metadata?.frequencyRange ||
                  "10 Hz telemetry sampling"
                }
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <InfoBox
                label="Records"
                value={dashboardData.summary.telemetryRecords}
              />
              <InfoBox
                label="Twin Health"
                value={`${dashboardData.summary.twinHealth}%`}
              />
              <InfoBox
                label="Warnings"
                value={dashboardData.summary.warningEvents}
              />
              <InfoBox
                label="Critical"
                value={dashboardData.summary.criticalEvents}
              />
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-[#111827] p-5">
            <div className="mb-4 flex items-center gap-3">
              <Radio className="text-cyan-300" size={22} />
              <h2 className="text-xl font-black">Required Columns</h2>
            </div>

            <div className="mt-4 space-y-2">
              {requiredColumns.map((column) => (
                <div
                  key={column}
                  className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-2 text-sm"
                >
                  <span className="text-slate-300">{column}</span>
                  <CheckCircle2 size={16} className="text-cyan-300" />
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
              <p className="text-sm font-black text-cyan-300">
                Optional Metadata Columns
              </p>
              <p className="mt-2 text-xs leading-5 text-slate-400">
                aircraft_model, frequency_range
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoBox({ label, value }) {
  return (
    <div className="rounded-2xl bg-[#0B1220] p-4">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
        {label}
      </p>
      <p className="mt-2 text-xl font-black">{value}</p>
    </div>
  );
}

function WideInfoBox({ label, value }) {
  return (
    <div className="rounded-2xl bg-[#0B1220] p-4">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
        {label}
      </p>
      <p className="mt-2 text-sm font-black text-white">{value}</p>
    </div>
 );
}