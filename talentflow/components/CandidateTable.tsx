
import { Candidate } from "@/types";
import { getInitials, getStatusColor } from "@/lib/utils";

export default function CandidateTable({
  candidates,
}: {
  candidates: Candidate[];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-gray-100 text-xs uppercase tracking-wider text-gray-400">
            <th className="px-5 py-4 font-semibold">Candidate</th>
            <th className="px-5 py-4 font-semibold">Position</th>
            <th className="px-5 py-4 font-semibold">Source</th>
            <th className="px-5 py-4 font-semibold">Experience</th>
            <th className="px-5 py-4 font-semibold">Status</th>
          </tr>
        </thead>

        <tbody>
          {candidates.map((candidate) => (
            <tr
              key={candidate.id}
              className="border-b border-gray-50 last:border-0 hover:bg-gray-50/70"
            >
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-600">
                    {getInitials(candidate.name)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {candidate.name}
                    </p>
                    <p className="text-xs text-gray-400">{candidate.email}</p>
                  </div>
                </div>
              </td>

              <td className="px-5 py-4 text-sm text-gray-600">
                {candidate.position}
              </td>
              <td className="px-5 py-4 text-sm text-gray-600">
                {candidate.source}
              </td>
              <td className="px-5 py-4 text-sm text-gray-600">
                {candidate.experience} years
              </td>
              <td className="px-5 py-4">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(candidate.status)}`}>
                  {candidate.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
