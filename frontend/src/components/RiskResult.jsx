const getRiskLevel = (probability) => {
  if (probability >= 0.7) return "HIGH";
  if (probability >= 0.4) return "MEDIUM";
  return "LOW";
};

const getColor = (level) => {
  if (level === "HIGH") return "text-red-400 border-red-500/40 bg-red-500/5";
  if (level === "MEDIUM") return "text-yellow-400 border-yellow-500/40 bg-yellow-500/5";
  return "text-green-400 border-green-500/40 bg-green-500/5";
};

const getStatusText = (prediction, probability) => {
  if (prediction === 1) {
    return "🚨 Arrest Likely";
  }
  return "✓ No Arrest Expected";
};

export default function RiskResult({ result }) {
  if (!result) return null;

  const riskLevel = getRiskLevel(result.arrest_probability);
  const probability = (result.arrest_probability * 100).toFixed(1);

  return (
    <div className={`mt-6 p-6 rounded-2xl border bg-black/40 backdrop-blur-lg ${getColor(riskLevel)}`}>
      <h3 className="text-xl font-semibold mb-4">Prediction Result</h3>

      {/* Status */}
      <div className="mb-4">
        <p className="text-sm text-gray-400 mb-1">Prediction</p>
        <p className="text-2xl font-bold">
          {getStatusText(result.prediction, result.arrest_probability)}
        </p>
      </div>

      {/* Probability */}
      <div className="mb-4">
        <p className="text-sm text-gray-400 mb-2">Arrest Probability</p>
        <div className="relative h-3 rounded-full bg-black/60 border border-cyan-500/20 overflow-hidden">
          <div
            className="h-full transition-all duration-500"
            style={{
              width: `${result.arrest_probability * 100}%`,
              backgroundColor:
                riskLevel === "HIGH"
                  ? "#f87171"
                  : riskLevel === "MEDIUM"
                  ? "#facc15"
                  : "#4ade80",
            }}
          />
        </div>
        <p className="text-lg font-bold mt-2">{probability}%</p>
      </div>

      {/* Risk Level Badge */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">Risk Level</p>
        <span
          className={`px-4 py-2 rounded-full font-semibold text-sm border ${getColor(riskLevel)}`}
        >
          {riskLevel}
        </span>
      </div>

      {/* Risk Description */}
      <div className="mt-4 text-xs text-gray-500">
        {riskLevel === "HIGH" && (
          <p>⚠️ High probability of arrest. Increase security measures.</p>
        )}
        {riskLevel === "MEDIUM" && (
          <p>⚡ Moderate arrest risk. Monitor and take precautions.</p>
        )}
        {riskLevel === "LOW" && (
          <p>✓ Low arrest risk. Standard security protocols sufficient.</p>
        )}
      </div>
    </div>
  );
}