
"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jul", applications: 42, hires: 12 },
  { month: "Aug", applications: 58, hires: 18 },
  { month: "Sep", applications: 48, hires: 14 },
  { month: "Oct", applications: 75, hires: 21 },
  { month: "Nov", applications: 68, hires: 19 },
  { month: "Dec", applications: 82, hires: 25 },
];

export default function RecruitmentChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={8}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5" />
          <XAxis dataKey="month" axisLine={false} tickLine={false} />
          <YAxis axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #e5e7eb",
            }}
          />
          <Bar
            dataKey="applications"
            name="Applications"
            fill="#6366f1"
            radius={[5, 5, 0, 0]}
          />
          <Bar
            dataKey="hires"
            name="Hires"
            fill="#10b981"
            radius={[5, 5, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
