import {
  AlertTriangle,
  BookOpen,
  BrainCircuit,
  Database,
  FileQuestion,
  Gauge,
  Upload,
} from "lucide-react";

const helpSections = [
  {
    icon: BookOpen,
    title: "What is SkyLink?",
    text: "SkyLink is an aircraft health monitoring dashboard that uses telemetry data to predict aircraft health and update a Digital Twin health score.",
  },
  {
    icon: Upload,
    title: "How to upload CSV?",
    text: "Open Upload Dataset, choose a CSV file, and the dashboard will automatically update charts, prediction results, and Digital Twin health.",
  },
  {
    icon: Database,
    title: "Required CSV columns",
    text: "The CSV should include time, engine_temp, rpm, airspeed, altitude, throttle, oil_pressure, vibration, fuel_flow, and status.",
  },
  {
    icon: BrainCircuit,
    title: "How prediction works?",
    text: "In Phase-I, rule-based thresholds classify each row as Normal, Warning, or Critical. Later, FastAPI will run Random Forest prediction in Python.",
  },
  {
    icon: Gauge,
    title: "How Digital Twin works?",
    text: "The Digital Twin starts at 100%. Warning reduces health by 5 points, and Critical reduces health by 10 points.",
  },
  {
    icon: AlertTriangle,
    title: "What does Critical mean?",
    text: "Critical means vibration, oil pressure, or engine temperature crossed a high-risk threshold and immediate inspection may be required.",
  },
];

export default function HelpCenter() {
  return (
    <main className="min-h-screen flex-1 bg-[#0B0F19] px-7 py-6 text-white">
      <header className="mb-7 flex items-center justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-cyan-300">
            Documentation
          </p>
          <h1 className="mt-2 text-3xl font-black">Help Center</h1>
          <p className="mt-2 text-slate-400">
            Learn how to use SkyLink dashboard, upload data, understand predictions,
            and explain the Digital Twin workflow.
          </p>
        </div>

        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-5 py-3">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-cyan-300">
            Project Phase
          </p>
          <p className="mt-1 text-lg font-black">Frontend Complete</p>
        </div>
      </header>

      <section className="grid grid-cols-3 gap-5">
        {helpSections.map((section) => {
          const Icon = section.icon;

          return (
            <div
              key={section.title}
              className="rounded-[28px] border border-white/10 bg-[#111827] p-5"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                <Icon size={24} />
              </div>

              <h2 className="text-xl font-black">{section.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                {section.text}
              </p>
            </div>
          );
        })}
      </section>

      <section className="mt-5 grid grid-cols-12 gap-5">
        <div className="col-span-7 rounded-[28px] border border-white/10 bg-[#111827] p-5">
          <div className="mb-5 flex items-center gap-3">
            <FileQuestion size={22} className="text-cyan-300" />
            <h2 className="text-xl font-black">Frequently Asked Questions</h2>
          </div>

          <FAQ
            question="Does the dashboard work without uploading CSV?"
            answer="Yes. Built-in demo telemetry is shown by default so the dashboard always has preview data."
          />

          <FAQ
            question="What happens after CSV upload?"
            answer="The uploaded CSV replaces the demo data and updates all dashboard charts, cards, predictions, Digital Twin timeline, and reports."
          />

          <FAQ
            question="Is SimConnect active now?"
            answer="No. SimConnect is planned as future work. Phase-I uses simulated CSV telemetry."
          />

          <FAQ
            question="Is Random Forest active now?"
            answer="Frontend uses rule-based prediction now. Random Forest will be handled by Python FastAPI backend."
          />
        </div>

        <div className="col-span-5 rounded-[28px] border border-white/10 bg-[#111827] p-5">
          <h2 className="text-xl font-black">System Flow</h2>

          <div className="mt-5 space-y-3">
            {[
              "CSV Telemetry Upload",
              "Dataset Validation",
              "Cleaning & Feature Preparation",
              "Health Prediction",
              "Digital Twin Update",
              "Model Evaluation",
              "Export Reports",
            ].map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0B1220] px-4 py-3"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400 text-sm font-black text-slate-950">
                  {index + 1}
                </div>
                <p className="font-bold text-slate-300">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function FAQ({ question, answer }) {
  return (
    <div className="border-b border-white/10 py-4 last:border-b-0">
      <p className="font-black text-white">{question}</p>
      <p className="mt-2 text-sm leading-6 text-slate-400">{answer}</p>
    </div>
  );
}