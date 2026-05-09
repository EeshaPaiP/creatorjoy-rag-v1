"use client";
import { useState } from "react";

export default function CreatorJoyAnalyst() {
  const [urlA, setUrlA] = useState("");
  const [urlB, setUrlB] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState("");

  const handleAnalyze = async () => {
    setLoading(true);
    setAnalysis("");
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: JSON.stringify({ urlA, urlB }),
      });

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader!.read();
        if (done) break;
        setAnalysis((prev) => prev + decoder.decode(value));
      }
    } catch (err) {
      setAnalysis("Error: Make sure your GROQ_API_KEY is set in .env.local");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white p-8 font-sans">
      <div className="max-w-3xl mx-auto border border-zinc-800 rounded-2xl p-8 bg-zinc-900/50 shadow-2xl">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tighter mb-2">
            CreatorJoy <span className="text-blue-500 underline decoration-blue-500/30">Analyst</span>
          </h1>
          <p className="text-zinc-400">Cross-Platform RAG: YouTube, Instagram, & Facebook</p>
        </header>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-zinc-500 mb-2">Content URL A</label>
            <input 
              className="w-full bg-black/40 border border-zinc-800 p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="Paste Instagram Reel or YouTube URL..."
              value={urlA}
              onChange={(e) => setUrlA(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-500 mb-2">Content URL B</label>
            <input 
              className="w-full bg-black/40 border border-zinc-800 p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="Paste Instagram Reel or YouTube URL..."
              value={urlB}
              onChange={(e) => setUrlB(e.target.value)}
            />
          </div>

          <button 
            onClick={handleAnalyze}
            disabled={loading || !urlA || !urlB}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-600/20"
          >
            {loading ? "Computing Comparison..." : "Analyze Performance"}
          </button>
        </div>

        {analysis && (
          <div className="mt-10 p-6 bg-black/40 border border-zinc-800 rounded-xl">
            <h3 className="text-blue-400 font-bold mb-4 flex items-center gap-2">
              <span className="h-2 w-2 bg-blue-400 rounded-full animate-pulse"></span>
              AI Insights
            </h3>
            <div className="prose prose-invert max-w-none text-zinc-300 whitespace-pre-wrap">
              {analysis}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}