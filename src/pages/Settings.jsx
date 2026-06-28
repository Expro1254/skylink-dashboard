import { useState } from "react";
import {
  Bell,
  Database,
  Gauge,
  Lock,
  Palette,
  RotateCcw,
  Settings as SettingsIcon,
  SlidersHorizontal,
  User,
} from "lucide-react";

const tabs = [
  { key: "general", label: "General", icon: SettingsIcon },
  { key: "profile", label: "Profile", icon: User },
  { key: "dataset", label: "Dataset", icon: Database },
  { key: "rules", label: "Prediction Rules", icon: SlidersHorizontal },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "appearance", label: "Appearance", icon: Palette },
  { key: "security", label: "Security", icon: Lock },
];

export default function Settings({ dashboardData, onResetDataset }) {
  const [activeTab, setActiveTab] = useState("general");

  return (
    <main className="min-h-screen flex-1 bg-[#0B0F19] px-7 py-6 text-white">
      <header className="mb-7">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-cyan-300">
          System Configuration
        </p>
        <h1 className="mt-2 text-3xl font-black">Settings</h1>
        <p className="mt-2 text-slate-400">
          Manage SkyLink dashboard preferences, dataset settings and prediction thresholds.
        </p>
      </header>

      <section className="grid grid-cols-12 gap-5">
        <aside className="col-span-3 rounded-[28px] border border-white/10 bg-[#111827] p-4">
          <div className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.key;

              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-black transition ${
                    active
                      ? "bg-cyan-400 text-slate-950"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </aside>

        <div className="col-span-9 rounded-[28px] border border-white/10 bg-[#111827] p-6">
          {activeTab === "general" && <GeneralSettings />}
          {activeTab === "profile" && <ProfileSettings />}
          {activeTab === "dataset" && (
            <DatasetSettings
              dashboardData={dashboardData}
              onResetDataset={onResetDataset}
            />
          )}
          {activeTab === "rules" && <PredictionRules />}
          {activeTab === "notifications" && <NotificationSettings />}
          {activeTab === "appearance" && <AppearanceSettings />}
          {activeTab === "security" && <SecuritySettings />}
        </div>
      </section>
    </main>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-7">
      <h2 className="text-2xl font-black">{title}</h2>
      <p className="mt-2 text-sm text-slate-400">{subtitle}</p>
    </div>
  );
}

function SettingRow({ label, value, children }) {
  return (
    <div className="flex items-center justify-between border-b border-white/10 py-5">
      <div>
        <p className="font-bold text-white">{label}</p>
        {value && <p className="mt-1 text-sm text-slate-400">{value}</p>}
      </div>
      <div>{children}</div>
    </div>
  );
}

function Toggle({ active = true }) {
  return (
    <button
      className={`flex h-8 w-14 items-center rounded-full p-1 transition ${
        active ? "bg-cyan-400" : "bg-slate-700"
      }`}
    >
      <span
        className={`h-6 w-6 rounded-full bg-white transition ${
          active ? "translate-x-6" : "translate-x-0"
        }`}
      />
    </button>
  );
}

function GeneralSettings() {
  return (
    <>
      <SectionHeader
        title="General"
        subtitle="Basic project configuration and dashboard mode."
      />

      <SettingRow label="Project Name" value="SkyLink Integrated Aircraft Health & Digital Twin Dashboard">
        <span className="text-sm font-bold text-cyan-300">Active</span>
      </SettingRow>

      <SettingRow label="Project Mode" value="Frontend prototype now, FastAPI backend later">
        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-black text-cyan-300">
          Demo
        </span>
      </SettingRow>

      <SettingRow label="Language" value="Dashboard language">
        <select className="rounded-2xl border border-white/10 bg-[#0B1220] px-4 py-3 text-sm font-bold text-white">
          <option>English</option>
        </select>
      </SettingRow>
    </>
  );
}

function ProfileSettings() {
  return (
    <>
      <SectionHeader
        title="Profile"
        subtitle="User profile information for frontend demo."
      />

      <SettingRow label="Username" value="skylink_user">
        <button className="rounded-2xl border border-white/10 px-4 py-2 text-sm font-bold text-slate-300 hover:bg-white/5">
          Edit
        </button>
      </SettingRow>

      <SettingRow label="Email" value="skylink.demo@fyp.com">
        <span className="text-sm text-slate-500">Demo account</span>
      </SettingRow>

      <SettingRow label="Role" value="Aircraft Data Analyst">
        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-black text-cyan-300">
          Admin
        </span>
      </SettingRow>
    </>
  );
}

function DatasetSettings({ dashboardData, onResetDataset }) {
  return (
    <>
      <SectionHeader
        title="Dataset"
        subtitle="Current telemetry dataset and upload behavior."
      />

      <SettingRow label="Current Dataset" value={dashboardData.datasetName}>
        <span className="text-sm font-black text-cyan-300">Loaded</span>
      </SettingRow>

      <SettingRow label="Telemetry Records" value={`${dashboardData.summary.telemetryRecords} rows processed`}>
        <Database size={20} className="text-cyan-300" />
      </SettingRow>

      <SettingRow label="Default Data" value="Built-in demo data is shown before CSV upload">
        <Toggle active />
      </SettingRow>

      <SettingRow label="Reset Dataset" value="Reset to built-in demo data">
        <button  onClick={onResetDataset}  className="flex items-center gap-2 rounded-2xl border border-white/10 px-4 py-2 text-sm font-bold text-slate-300 hover:bg-white/5">  <RotateCcw size={16} />  Reset</button>
      </SettingRow>
    </>
  );
}

function PredictionRules() {
  const rules = [
    ["Critical Vibration", "vibration ≥ 5.0g"],
    ["Warning Vibration", "vibration ≥ 3.3g"],
    ["Critical Oil Pressure", "oil pressure < 35 PSI"],
    ["Warning Oil Pressure", "oil pressure ≤ 39 PSI"],
    ["Critical Engine Temp", "engine temp ≥ 90°C"],
    ["Warning Engine Temp", "engine temp ≥ 84°C"],
  ];

  return (
    <>
      <SectionHeader
        title="Prediction Rules"
        subtitle="Phase-I rule-based logic used before backend ML model integration."
      />

      <div className="grid grid-cols-2 gap-4">
        {rules.map(([title, rule]) => (
          <div
            key={title}
            className="rounded-2xl border border-white/10 bg-[#0B1220] p-4"
          >
            <p className="text-sm font-black text-white">{title}</p>
            <p className="mt-2 text-sm text-cyan-300">{rule}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
        <div className="flex items-start gap-3">
          <Gauge size={20} className="mt-1 text-cyan-300" />
          <p className="text-sm leading-6 text-slate-300">
            These thresholds simulate prediction in the frontend. Later, FastAPI will run
            Random Forest and Digital Twin logic from Python.
          </p>
        </div>
      </div>
    </>
  );
}

function NotificationSettings() {
  return (
    <>
      <SectionHeader
        title="Notifications"
        subtitle="Configure alert preferences for aircraft health events."
      />

      <SettingRow label="Warning Alerts" value="Notify when aircraft enters Warning state">
        <Toggle active />
      </SettingRow>

      <SettingRow label="Critical Alerts" value="Notify when aircraft enters Critical state">
        <Toggle active />
      </SettingRow>

      <SettingRow label="Digital Twin Degradation Alerts" value="Notify when twin health decreases">
        <Toggle active />
      </SettingRow>
    </>
  );
}

function AppearanceSettings() {
  return (
    <>
      <SectionHeader
        title="Appearance"
        subtitle="Visual settings for dashboard presentation."
      />

      <SettingRow label="Dark Aviation Theme" value="Default SkyLink dark theme">
        <Toggle active />
      </SettingRow>

      <SettingRow label="Chart Animations" value="Enable smooth chart transitions">
        <Toggle active />
      </SettingRow>

      <SettingRow label="Accent Color" value="SkyLink cyan">
        <span className="h-8 w-8 rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]" />
      </SettingRow>
    </>
  );
}

function SecuritySettings() {
  return (
    <>
      <SectionHeader
        title="Security"
        subtitle="Frontend security placeholder for future login system."
      />

      <SettingRow label="Login Required" value="Will be enabled before final frontend completion">
        <Toggle active={false} />
      </SettingRow>

      <SettingRow label="Local Session" value="Current frontend uses local state">
        <span className="text-sm font-bold text-slate-400">Prototype</span>
      </SettingRow>
    </>
  );
}