export default function KPICards({ stats }) {
  if (!stats) return null;

  const cards = [
    { label: "Hotspots", value: stats.hotspot_count, color: "text-red-400" },
    { label: "Avg Risk", value: stats.avg_risk.toFixed(2), color: "text-yellow-400" },
    { label: "High Risk Zones", value: stats.high_risk, color: "text-cyan-400" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {cards.map((c, i) => (
        <div key={i} className="p-5 rounded-2xl bg-black/40 backdrop-blur-lg border border-cyan-500/20">
          <p className="text-sm text-gray-400">{c.label}</p>
          <p className={`text-2xl font-bold ${c.color}`}>{c.value}</p>
        </div>
      ))}
    </div>
  );
}