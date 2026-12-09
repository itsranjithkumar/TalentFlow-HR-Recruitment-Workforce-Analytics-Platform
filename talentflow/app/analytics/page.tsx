
"use client";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { initialCandidates } from "@/lib/data";

const COLORS = ["#6366f1", "#f59e0b", "#8b5cf6", "#10b981", "#ef4444"];

export default function AnalyticsPage() {
  const candidates = initialCandidates;

  const stages = ["Applied", "Screening", "Interview", "Offered", "Hired", "Rejected"];

  const stageData = stages.map((stage) => ({
    name: stage,
    value: candidates.filter((c) => c.status === stage).length,
  }));

  const sourceNames = ["LinkedIn", "Referral", "Job Portal", "Company Website"];

  const sourceData = sourceNames.map((source) => ({
    name: source,
    applications: candidates.filter((c) => c.source === source).length,
  }));

  const total = candidates.length;
  const hired = candidates.filter((c) => c.status === "Hired").length;
  const interviews = candidates.filter((c) => c.status === "Interview").length;
  const hiringRate = total ? ((hired / total) * 100).toFixed(1) : "0";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Recruitment Analytics</h1>
        <p className="mt-1 text-sm text-gray-500">
          Recruitment performance and workforce insights.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Applications", value: total },
          { label: "Successful Hires", value: hired },
          { label: "Active Interviews", value: interviews },
          { label: "Hiring Rate", value: `${hiringRate}%` },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">{item.label}</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="font-bold text-gray-900">Candidate Distribution</h2>
          <p className="mt-1 text-xs text-gray-500">Candidates by recruitment stage</p>

          <div className="mt-5 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={stageData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                  {stageData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="font-bold text-gray-900">Recruitment Sources</h2>
          <p className="mt-1 text-xs text-gray-500">Applications by candidate source</p>

          <div className="mt-5 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sourceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="applications" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
        <h2 className="font-bold text-indigo-950">HR Analytics Insight</h2>
        <p className="mt-2 text-sm leading-6 text-indigo-800">
          The current demonstration dataset contains {total} candidates and {hired} successful hires.
          The hiring rate is {hiringRate}%. Recruitment teams can use source
          analysis and pipeline conversion to identify bottlenecks and improve
          hiring efficiency.
        </p>
        <p className="mt-2 text-xs text-indigo-700">
          This is a sample calculation using simulated records, not actual company performance.
        </p>
      </section>
    </div>
  );
}
