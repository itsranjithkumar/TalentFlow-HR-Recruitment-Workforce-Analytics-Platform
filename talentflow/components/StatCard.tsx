
import { LucideIcon, TrendingUp } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change: string;
  icon: LucideIcon;
  color: string;
}

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  color,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={22} />
        </div>
        <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
          <TrendingUp size={14} />
          {change}
        </span>
      </div>

      <p className="mt-5 text-sm font-medium text-gray-500">{title}</p>
      <h3 className="mt-1 text-3xl font-bold tracking-tight text-gray-900">
        {value}
      </h3>
    </div>
  );
}
