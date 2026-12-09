
import {
  Users,
  UserCheck,
  BriefcaseBusiness,
  CalendarCheck,
  ArrowUpRight,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import RecruitmentChart from "@/components/RecruitmentChart";
import CandidateTable from "@/components/CandidateTable";
import { initialCandidates } from "@/lib/data";

export default function DashboardPage() {
  const candidates = initialCandidates;

  const total = candidates.length;
  const hired = candidates.filter((c) => c.status === "Hired").length;
  const interviews = candidates.filter((c) => c.status === "Interview").length;
  const screening = candidates.filter((c) => c.status === "Screening").length;

  const stats = [
    {
      title: "Total Applications",
      value: total,
      change: "+12.5%",
      icon: Users,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "In Screening",
      value: screening,
      change: "+8.2%",
      icon: UserCheck,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Interviews",
      value: interviews,
      change: "+5.4%",
      icon: CalendarCheck,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Successful Hires",
      value: hired,
      change: "+10.3%",
      icon: BriefcaseBusiness,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, HR Team
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Here's what's happening with your recruitment today.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600">
          Recruitment Overview · Demo Data
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-gray-900">
                Recruitment Performance
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Monthly applications and successful hires
              </p>
            </div>
            <span className="rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-500">
              Last 6 months
            </span>
          </div>
          <RecruitmentChart />
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="font-bold text-gray-900">Recruitment Funnel</h2>
          <p className="mt-1 text-xs text-gray-500">
            Candidate distribution by stage
          </p>

          <div className="mt-7 space-y-6">
            {[
              { name: "Applied", count: total, width: 100, color: "bg-indigo-500" },
              { name: "Screening", count: screening, width: 65, color: "bg-amber-500" },
              { name: "Interview", count: interviews, width: 45, color: "bg-purple-500" },
              { name: "Hired", count: hired, width: 25, color: "bg-emerald-500" },
            ].map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-gray-600">{item.name}</span>
                  <span className="font-bold text-gray-900">{item.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.width}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-indigo-50 p-4">
            <p className="text-sm font-semibold text-indigo-900">
              Recruitment insight
            </p>
            <p className="mt-1 text-xs leading-5 text-indigo-700">
              Monitor candidate movement between recruitment stages to
              identify delays and improve hiring efficiency.
            </p>
          </div>
        </section>
      </div>

      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex items-center justify-between p-6">
          <div>
            <h2 className="font-bold text-gray-900">Recent Candidates</h2>
            <p className="mt-1 text-xs text-gray-500">
              Latest candidate applications
            </p>
          </div>
          <a
            href="/candidates"
            className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
          >
            View all <ArrowUpRight size={16} />
          </a>
        </div>
        <CandidateTable candidates={candidates.slice(0, 5)} />
      </section>
    </div>
  );
}
