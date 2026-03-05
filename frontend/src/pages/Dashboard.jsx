import { useState } from "react";
import RiskForm from "../components/RiskForm";
import RiskResult from "../components/RiskResult";
import KPICards from "../components/KPICards";
import Loader from "../components/Loader";
import HotspotMap from "../components/HotspotMap"; // ✅ default import

export default function Dashboard() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const stats = {
    hotspot_count: 24,
    avg_risk: 0.38,
    high_risk: 6,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6">
      <h1 className="text-3xl font-bold text-cyan-400 mb-6">
        AI Crime Hotspot Dashboard
      </h1>

      <KPICards stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Map */}
        <HotspotMap selectedPoint={result} />

        {/* Right Panel */}
        <div>
          <RiskForm onResult={setResult} setLoading={setLoading} />
          {loading && <Loader />}
          <RiskResult result={result} />
        </div>
      </div>
    </div>
  );
}