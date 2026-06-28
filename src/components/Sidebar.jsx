import {
  Activity,
  BarChart3,
  Database,
  Download,
  Gauge,
  HelpCircle,
  LayoutDashboard,
  Plane,
  Radio,
  Settings,
  Upload,
} from "lucide-react";

const mainMenuItems = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "upload", label: "Upload Dataset", icon: Upload },
  { key: "prediction", label: "Health Prediction", icon: Activity },
  { key: "digitalTwin", label: "Digital Twin", icon: Gauge },
  { key: "evaluation", label: "Model Evaluation", icon: BarChart3 },
  { key: "reports", label: "Reports", icon: Download },
];

const bottomMenuItems = [
  { key: "settings", label: "Settings", icon: Settings },
  { key: "help", label: "Help Center", icon: HelpCircle },
];

export default function Sidebar({
  activePage,
  setActivePage,
  currentUser,
  onLogout,
  dashboardData,
}) {
  const metadata = dashboardData?.metadata || {};
  const isDemoDataset = dashboardData?.datasetName === "Built-in Demo Dataset";

  return (
    <aside className="sticky top-0 flex h-screen w-72 shrink-0 flex-col border-r border-white/10 bg-[#0B1220] px-5 py-5">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400 text-slate-950">
          <Plane size={26} />
        </div>

        <div>
          <h1 className="text-xl font-black text-white">SkyLink</h1>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
            Digital Twin
          </p>
        </div>
      </div>

      <nav className="space-y-2">
        {mainMenuItems.map((item) => (
          <MenuButton
            key={item.key}
            item={item}
            activePage={activePage}
            setActivePage={setActivePage}
          />
        ))}
      </nav>

      <div className="mt-6 rounded-[26px] border border-cyan-400/20 bg-cyan-400/10 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Database size={18} className="text-cyan-300" />
          <p className="text-xs font-black uppercase tracking-[0.16em] text-cyan-300">
            Mission Metadata
          </p>
        </div>

        <div className="space-y-3">
          <MetadataItem
            label="Aircraft Model"
            value={
              metadata.aircraftModel || "Cessna 172 Skyhawk - Simulated"
            }
          />

          <MetadataItem
            label="Frequency Range"
            value={
              metadata.frequencyRange || "10 Hz telemetry sampling"
            }
          />

          <MetadataItem
            label="Source"
            value={isDemoDataset ? "Demo Dataset" : "Uploaded CSV"}
          />
        </div>

        <div className="mt-4 rounded-2xl border border-white/10 bg-[#0B1220] p-3">
          <div className="flex items-center gap-2">
            <Radio size={16} className="text-cyan-300" />
            <p className="text-xs font-bold text-slate-300">
              MSFS aircraft selection is external
            </p>
          </div>
        </div>
      </div>

      <div className="mt-auto space-y-2">
        {bottomMenuItems.map((item) => (
          <MenuButton
            key={item.key}
            item={item}
            activePage={activePage}
            setActivePage={setActivePage}
          />
        ))}

        <div className="mt-4 rounded-3xl border border-white/10 bg-[#0B1220] p-4">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
            Signed in as
          </p>

          <p className="mt-2 truncate text-sm font-black text-white">
            {currentUser?.username}
          </p>

          <button
            onClick={onLogout}
            className="mt-4 w-full rounded-2xl border border-red-400/20 bg-red-400/10 px-4 py-2 text-sm font-black text-red-300 hover:bg-red-400/20"
          >
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}

function MenuButton({ item, activePage, setActivePage }) {
  const Icon = item.icon;
  const active = activePage === item.key;

  return (
    <button
      onClick={() => setActivePage(item.key)}
      className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-black transition ${
        active
          ? "bg-cyan-400 text-slate-950"
          : "text-slate-400 hover:bg-white/5 hover:text-white"
      }`}
    >
      <Icon size={19} />
      {item.label}
    </button>
  );
}

function MetadataItem({ label, value }) {
  return (
    <div className="rounded-2xl bg-[#0B1220] p-3">
      <p className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-sm font-black leading-5 text-white">{value}</p>
    </div>
  );
}