import { useState } from "react";
import axios from "axios";
import React from "react";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Please upload transcript");

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/analyze", formData);
      const parsed = JSON.parse(res.data.result);
      setResult(parsed);
    } catch (err) {
      alert("Error analyzing transcript");
    }
    setLoading(false);
  };

  const toneColor = () => {
    if (!result?.tone) return "bg-gray-500";
    if (result.tone.toLowerCase().includes("positive"))
      return "bg-green-500";
    if (result.tone.toLowerCase().includes("neutral"))
      return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#111827] to-black text-white p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-extrabold text-center mb-4 bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
          AI Earnings Call Analyzer
        </h1>

        <p className="text-center text-gray-400 mb-10">
          Upload earnings transcripts and extract actionable financial insights instantly.
        </p>

        {/* Upload Card */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-10 shadow-2xl">

          <div className="flex flex-col items-center gap-6">

            <label className="w-full cursor-pointer border-2 border-dashed border-indigo-500 p-8 rounded-xl text-center hover:bg-indigo-500/10 transition">
              <p className="text-gray-300">
                {file ? file.name : "Drag & Drop Transcript Here or Click to Upload"}
              </p>
              <input
                type="file"
                className="hidden"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </label>

            <button
              onClick={handleUpload}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-105 transform transition-all duration-300 px-10 py-3 rounded-xl font-semibold shadow-lg"
            >
              {loading ? "Analyzing..." : "Analyze Transcript"}
            </button>
          </div>
        </div>

        {/* Results */}
        {result && (
          <div className="grid md:grid-cols-2 gap-8 mt-12">

            <GlassCard title="Tone">
              <span className={`px-4 py-2 rounded-full text-white text-sm ${toneColor()}`}>
                {result.tone}
              </span>
            </GlassCard>

            <GlassCard title="Confidence Level">
              {result.confidence_level}
            </GlassCard>

            <ListCard title="Positives" items={result.positives} />
            <ListCard title="Risks" items={result.risks} />

            <GlassCard title="Forward Guidance">
              {result.forward_guidance}
            </GlassCard>

            <GlassCard title="Capacity Trends">
              {result.capacity_trends}
            </GlassCard>

            <ListCard title="Growth Initiatives" items={result.growth_initiatives} />

          </div>
        )}

      </div>
    </div>
  );
}

function GlassCard({ title, children }) {
  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xl hover:shadow-indigo-500/20 transition duration-300">
      <h2 className="text-lg font-semibold mb-4 text-indigo-400">{title}</h2>
      <div className="text-gray-300">{children}</div>
    </div>
  );
}

function ListCard({ title, items }) {
  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xl">
      <h2 className="text-lg font-semibold mb-4 text-indigo-400">{title}</h2>
      <ul className="space-y-2 text-gray-300">
        {items?.map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="text-indigo-400">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;