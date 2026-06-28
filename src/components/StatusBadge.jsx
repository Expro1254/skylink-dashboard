export default function StatusBadge({ status }) {
  const styles = {
    Normal: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    Warning: "border-amber-400/20 bg-amber-400/10 text-amber-300",
    Critical: "border-red-400/20 bg-red-400/10 text-red-300",
  };

  return (
    <span
      className={`rounded-full border px-3 py-1 text-xs font-black ${
        styles[status] || styles.Normal
      }`}
    >
      {status}
    </span>
  );
}